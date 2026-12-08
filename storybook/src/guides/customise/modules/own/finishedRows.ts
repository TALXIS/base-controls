import { IGridModule } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'

//names the module for TypeScript, with what its onLoad returns
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        finishedRows: void
    }
}

export interface IFinishedRowsParameters {
    isFinished: (record: IRecord) => boolean
    /** The columns a finished row may still change. */
    editableColumns?: string[]
}

/** Greys out and locks finished rows, all but the columns it is told to leave editable. */
export const createFinishedRowsModule = (parameters: IFinishedRowsParameters): IGridModule<'finishedRows'> => ({
    name: 'finishedRows',
    onLoad: grid => {
        grid.services.get('cells').hooks.theme.add((builder, { record, row }) => {
            if (row === 'record' && parameters.isFinished(record)) {
                builder.tint('#8a8886', 'strong')
            }
        })
        //the editing module may load at the same time as this one
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                if (parameters.isFinished(record)) {
                    result.isLocked = true
                }
            })
            editing.locks.hooks.cell.add((result, { record, columnName }) => {
                if (parameters.isFinished(record) && parameters.editableColumns?.includes(columnName)) {
                    result.isLocked = false
                }
            })
        })
    },
})
