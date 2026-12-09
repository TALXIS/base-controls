import { IGrid, IGridModule, GRID_MODULE_PRIORITY } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { findDeal, isClosed, isSummaryRow, LOST, WON } from './pipeline'
import type { IFeature } from './features'

//the field saves the deal while auto-save is on
const closeDeal = async (grid: IGrid, deal: IRecord, stage: number) => {
    deal.setValue('probability', stage === WON ? 100 : 0)
    const result = await grid.fields.get(deal, 'stage').setValue(stage)
    //a refused save leaves the deal as it was
    if (result && !result.success) {
        deal.clearChanges()
    }
}

/** Mark as won and Mark as lost in the actions column; on a selected deal they close every selected deal. */
const dealCommands: IGridModule = {
    name: 'dealCommands',
    onLoad: grid => {
        const provider = grid.provider
        const closeDeals = async (deal: IRecord, stage: number) => {
            const selectedIds = provider.getSelectedRecordIds()
            const targets = selectedIds.includes(deal.getRecordId()) ? selectedIds.map(recordId => findDeal(provider, recordId)) : [deal]
            await Promise.all(targets.filter((target): target is IRecord => !!target && !isClosed(target)).map(target => closeDeal(grid, target, stage)))
        }
        const columns = grid.columns
        columns.hooks.definitions.add(columnDefs => {
            //an unbound column that holds only the commands below
            columnDefs.push(columns.createUnboundColDef({ colId: 'actions', headerName: 'Outcome', pinned: 'right', initialWidth: 96 }))
        })
        grid.cells.hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'actions' || isSummaryRow(record) || isClosed(record)) {
                return
            }
            result.commands.push({ key: 'won', text: 'Mark as won', iconOnly: true, iconName: 'Trophy2', onExecute: () => { closeDeals(record, WON) } })
            result.commands.push({ key: 'lost', text: 'Mark as lost', iconOnly: true, iconName: 'Cancel', onExecute: () => { closeDeals(record, LOST) } })
        })
    },
}

/** Paints won deals green and lost ones red. */
const closedDealColours: IGridModule = {
    name: 'closedDealColours',
    onLoad: grid => {
        //runs after grouping repaints the rows
        grid.cells.hooks.theme.add((builder, { record }) => {
            if (isSummaryRow(record) || !isClosed(record)) {
                return
            }
            builder.tint(Number(record.getValue('stage')) === WON ? '#107c10' : '#d13438')
        }, GRID_MODULE_PRIORITY.grouping + 1)
    },
}

/** Locks won and lost deals as a whole. */
const lockClosedDeals: IGridModule = {
    name: 'lockClosedDeals',
    onLoad: grid => {
        grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
            if (!isSummaryRow(record) && isClosed(record)) {
                result.isLocked = true
            }
        }))
    },
}

export const CLOSING_DEALS: { [feature: string]: IFeature } = {
    rowActions: () => ({ modules: [dealCommands] }),
    closedDealColours: () => ({ modules: [closedDealColours] }),
    lockClosedDeals: () => ({ modules: [lockClosedDeals] }),
}
