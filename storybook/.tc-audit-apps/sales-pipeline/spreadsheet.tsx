import { createCellSelectionModule, createClipboardModule, createEditingModule, IGridModule } from '@talxis/base-controls'
import type { IFeature } from './features'

//a little roomier than Excel's 20 pixels
const COMPACT_ROW_HEIGHT = 28

/** Recurring is edited right in its cell. */
const recurringSwitch: IGridModule = {
    name: 'recurringSwitch',
    onLoad: grid => {
        grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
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
    cellSelection: () => ({ modules: [createCellSelectionModule()] }),
    clipboard: () => ({ modules: [createClipboardModule()] }),
    compactRows: () => ({ rowHeight: COMPACT_ROW_HEIGHT }),
}
