import { IGridModule } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'

//names the module for TypeScript, with what its onLoad returns
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        lockClosedDeals: void
    }
}

export interface ILockClosedDealsParameters {
    /** The stages of a closed deal. */
    closedStages: number[]
    /** The columns a closed deal may still change. */
    editableColumns?: string[]
}

/** Locks closed deals, all but the columns it is told to leave editable. */
export const createLockClosedDealsModule = (parameters: ILockClosedDealsParameters): IGridModule<'lockClosedDeals'> => ({
    name: 'lockClosedDeals',
    onLoad: grid => {
        const isClosed = (deal: IRecord) => parameters.closedStages.includes(Number(deal.getValue('stage')))
        //the editing module may load at the same time as this one
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                if (isClosed(record)) {
                    result.isLocked = true
                }
            })
            editing.locks.hooks.cell.add((result, { record, columnName }) => {
                if (isClosed(record) && parameters.editableColumns?.includes(columnName)) {
                    result.isLocked = false
                }
            })
        })
    },
})
