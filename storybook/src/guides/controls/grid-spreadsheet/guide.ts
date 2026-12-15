import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Work like a spreadsheet',
    lead: 'Select, copy, paste and fill blocks of cells, and type straight into a cell.',
    iconName: 'ExcelDocument',
    imports: "import { Grid, createCellRangeSelectionModule, createClipboardModule, createEditingModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Copy cells to Excel',
            text: 'Drag across cells and Ctrl+C copies them with their column names, ready for any spreadsheet.',
            example: 'copy',
            demo: {
                steps: [
                    { say: 'Head office wants the first quarter for four stores. Start at January.', do: 'click', target: 'cell:Old Town Roastery/jan', pause: 400 },
                    { say: 'Drag across three months and four stores.', do: 'drag', target: 'cell:Old Town Roastery/jan', by: { x: 220, y: 126 }, pause: 1200 },
                    { say: 'Now Ctrl+C copies the block with its month names. Paste it here or in Excel.', do: 'show', target: 'field:Paste here to see what you copied', pause: 2400 },
                ],
            },
            suggestions: ['Copy the values without the column names', 'Copy amounts as plain numbers, without the currency sign'],
        },
        {
            title: 'Paste from a spreadsheet',
            text: 'Ctrl+V writes a block into the grid, and each value is read the way its column needs.',
            example: 'paste',
            suggestions: ['Save each pasted row at once', 'Refuse a pasted price below 1.00'],
        },
        {
            title: 'Drag a value along',
            text: 'A fill handle copies a value into the cells it is dragged over, like in Excel.',
            example: 'fill',
            demo: {
                steps: [
                    { say: 'The shop needs 120 hours this week, and 88 are planned.', do: 'show', target: 'text:of the 120 hours', pause: 1400 },
                    { say: 'David cannot work on Saturday. Delete clears his shift.', do: 'click', target: 'cell:David Kim/sat', pause: 400 },
                    { say: 'David cannot work on Saturday. Delete clears his shift.', do: 'press', text: 'Delete', pause: 1400 },
                    { say: 'Anna can do full days instead. Pick her Monday…', do: 'click', target: 'cell:Anna Novak/mon', pause: 500 },
                    { say: '…and drag the corner of the cell along to Saturday.', do: 'drag', target: '.ag-fill-handle', by: { x: 850, y: 0 }, pause: 1000 },
                    { say: 'Five shifts in one move, and the week is covered.', do: 'show', target: 'text:the week is covered', pause: 2200 },
                ],
            },
            suggestions: ['Let the handle fill only downwards', 'Stop a fill that takes a day past 10 hours'],
        },
        {
            title: 'Continue a series',
            text: 'Numbers and dates carry on by their own step. Alt (Option on a Mac) counts up from one cell.',
            example: 'series',
            demo: {
                steps: [
                    { say: 'Two deliveries are planned, a week apart. Select their dates, bags and drivers.', do: 'click', target: 'cell:Week 1/delivery', pause: 500 },
                    { say: 'Two deliveries are planned, a week apart. Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowRight', pause: 300 },
                    { say: 'Two deliveries are planned, a week apart. Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowRight', pause: 300 },
                    { say: 'Two deliveries are planned, a week apart. Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowDown', pause: 900 },
                    { say: 'Drag the corner down: a delivery every week, five more bags each time, drivers in turn.', do: 'drag', target: '.ag-fill-handle', by: { x: 0, y: 240 }, pause: 2800 },
                    { say: 'Only the first order has a number.', do: 'click', target: 'cell:Week 1/order', pause: 900 },
                    { say: 'Hold Alt and drag: the numbers count up from 101.', do: 'drag', target: '.ag-fill-handle', by: { x: 0, y: 282 }, hold: 'Alt', pause: 2600 },
                ],
            },
            suggestions: ['Let the handle fill only downwards', 'Copy the last value instead of continuing a series'],
        },
        {
            title: 'Type straight into a cell',
            text: 'A column with one-click editing shows a field in every cell, with nothing to open first.',
            example: 'in-cell',
            demo: {
                steps: [
                    { say: 'Riverside Kiosk now opens on Sundays. Flip its switch: nothing to open first.', do: 'click', target: '.ag-row[row-id="st2"] .ag-cell[col-id="sunday"] .ms-Toggle-background', pause: 1200 },
                    { say: 'Harbour Front adds five seats. Click into the cell and type.', do: 'click', target: '.ag-row[row-id="st4"] .ag-cell[col-id="seats"] input', pause: 400 },
                    { say: 'Harbour Front adds five seats. Click into the cell and type.', do: 'type', text: '60', pause: 300 },
                    { say: 'Harbour Front adds five seats. Click into the cell and type.', do: 'press', text: 'Enter', pause: 1000 },
                    { say: 'Both changes wait for Save in the ribbon.', do: 'show', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Make the Delivery switch save at once', 'Save each change at once'],
        },
    ],
}
