import { createCellRangeSelectionModule, createClipboardModule, createEditingModule, IGridModule } from '@talxis/base-controls'
import type { IFeature } from './features'

//a little roomier than Excel's 20 pixels
const COMPACT_ROW_HEIGHT = 28

/** Recurring is edited right in its cell. */
const recurringSwitch: IGridModule = {
    name: 'recurringSwitch',
    onLoad: grid => {
        grid.columns.hooks.definitions.add(columnDefs => {
            const recurring = columnDefs.find(colDef => colDef.colId === 'recurring')!
            recurring.context = { ...recurring.context, oneClickEdit: true }
        })
    },
}

export const SPREADSHEET: { [feature: string]: IFeature } = {
    //the Auto-save switch is the editing module's enableAutoSave option
    editing: ({ switches }) => ({
        modules: [createEditingModule({ enableAutoSave: !!switches.autoSave }), recurringSwitch],
    }),
    //the Fill handle switch is the cell selection module's handle option
    cellRangeSelection: ({ switches }) => ({ modules: [createCellRangeSelectionModule(switches.fillHandle ? { handle: { mode: 'fill' } } : undefined)] }),
    clipboard: () => ({ modules: [createClipboardModule()] }),
    compactRows: () => ({ rowHeight: COMPACT_ROW_HEIGHT }),
}
