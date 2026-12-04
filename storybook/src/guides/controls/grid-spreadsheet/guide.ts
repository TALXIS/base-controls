import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Work like a spreadsheet',
    lead: 'Select a block of cells, copy it to Excel, paste a block back, drag a value down the column, or type straight into a cell. Each is a module or a column setting, and every value still goes through the field of its type.',
    iconName: 'ExcelDocument',
    imports: "import { ClientSideGrid, createCellSelectionModule, createClipboardModule, createEditingModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Copy cells to a spreadsheet',
            text: '`createCellSelectionModule` lets the user drag across cells, and `createClipboardModule` copies them. Drag from a price down to a delivery date, press Ctrl+C, and paste into Excel or into the box below. The values come out as the grid shows them, under the column names.',
            example: 'copy',
            suggestions: ['Copy the values without the column names', 'Copy prices as plain numbers, without the currency sign'],
        },
        {
            title: 'Paste from a spreadsheet',
            text: 'With the editing module as well, Ctrl+V writes a block into the grid. Click Copy the supplier\'s update, click the Unit price of A4 copy paper and press Ctrl+V: three rows change and wait for Save. A value a column cannot read, like tbc in a date, is left as it was.',
            example: 'paste',
            suggestions: ['Save each pasted row at once', 'Refuse a pasted price below 1.00'],
        },
        {
            title: 'Drag a value down',
            text: 'Give the cell selection a fill handle. Click a Reorder at value and drag the small square at its corner down a few rows: the value is copied. Select two numbers first and the drag continues their series. Select cells and press Delete to clear them.',
            example: 'fill',
            suggestions: ['Let the handle fill only downwards', 'Lock the Product column so filling skips it'],
        },
        {
            title: 'Type straight into a cell',
            text: 'Set `oneClickEdit` in a column\'s `context` and its cells are fields all the time. Flip On sale with one click, or click In stock and type a number: there is nothing to open first.',
            example: 'in-cell',
            suggestions: ['Make the Next delivery column a date picker in the cell too', 'Save each change at once'],
        },
    ],
}
