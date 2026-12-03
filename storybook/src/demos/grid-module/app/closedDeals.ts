import { IGridModule } from '@talxis/base-controls'
import { isClosed } from './deals'

/** Locks won and lost deals, all but their Stage so a deal can be reopened. */
export const closedDealsModule: IGridModule<'closedDeals'> = {
    name: 'closedDeals',
    onLoad: grid => {
        //the editing module loads at the same time as this one
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                if (isClosed(record)) {
                    result.isLocked = true
                }
            })
            editing.locks.hooks.cell.add((result, { record, columnName }) => {
                if (columnName === 'stage' && isClosed(record)) {
                    result.isLocked = false
                }
            })
        })
    },
}
