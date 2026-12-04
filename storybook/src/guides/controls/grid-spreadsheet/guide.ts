import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Work like a spreadsheet',
    lead: 'Select, copy, paste and fill blocks of cells, and type straight into a cell.',
    iconName: 'ExcelDocument',
    imports: "import { ClientSideGrid, createCellSelectionModule, createClipboardModule, createEditingModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Copy cells to Excel',
            text: 'Drag across cells and Ctrl+C copies them with their column names, ready for any spreadsheet.',
            example: 'copy',
            demo: {
                steps: [
                    { say: 'Start at January for the Old Town Roastery.', do: 'show', target: 'cell:Old Town Roastery/jan', pause: 600 },
                    { say: 'Drag across three months and four stores.', do: 'drag', target: 'cell:Old Town Roastery/jan', by: { x: 220, y: 126 }, pause: 1500 },
                    { say: 'Ctrl+C copies the block under its month names.', do: 'show', target: 'text:Paste here to see what you copied', pause: 2500 },
                ],
            },
            suggestions: ['Copy the values without the column names', 'Copy amounts as plain numbers, without the currency sign'],
        },
        {
            title: 'Paste from a spreadsheet',
            text: 'Ctrl+V writes a block into the grid, and each value is read the way its column needs.',
            example: 'paste',
            demo: {
                highlights: [{ target: 'cell:A4 copy paper/price', label: 'Click here, press Ctrl+V' }],
                steps: [
                    { say: 'The supplier sends three rows to copy.', do: 'show', target: "text:Copy the supplier's update", pause: 1500 },
                    { say: 'Click where the block should start.', do: 'click', target: 'cell:A4 copy paper/price', pause: 1000 },
                    { say: 'Ctrl+V writes the three rows from here, ready to save.', do: 'show', target: 'cell:A4 copy paper/price', pause: 2000 },
                ],
            },
            suggestions: ['Save each pasted row at once', 'Refuse a pasted price below 1.00'],
        },
        {
            title: 'Drag a value along',
            text: 'A fill handle copies a value into the cells it is dragged over, like in Excel.',
            example: 'fill',
            demo: {
                highlights: [{ target: 'cell:Anna Novak/mon', label: 'Fill the week from here' }],
                steps: [
                    { say: 'Anna works 8 hours on Monday.', do: 'click', target: 'cell:Anna Novak/mon', pause: 600 },
                    { say: 'Drag the small square at the corner of the cell to Friday.', do: 'drag', target: '.ag-fill-handle', by: { x: 360, y: 0 }, pause: 1800 },
                    { say: 'Her whole week is filled, ready to save.', do: 'show', target: 'cell:Anna Novak/fri', pause: 1500 },
                    { say: 'David no longer works on Saturday.', do: 'click', target: 'cell:David Kim/sat', pause: 500 },
                    { say: 'Delete clears the cell.', do: 'press', text: 'Delete', pause: 2000 },
                ],
            },
            suggestions: ['Let the handle fill only downwards', 'Stop a fill that takes a day past 10 hours'],
        },
        {
            title: 'Type straight into a cell',
            text: 'A column with one-click editing shows a field in every cell, with nothing to open first.',
            example: 'in-cell',
            demo: {
                steps: [
                    { say: 'The Riverside Kiosk now opens on Sundays.', do: 'click', target: '.ag-row[row-id="st2"] .ag-cell[col-id="sunday"] .ms-Toggle-background', pause: 1200 },
                    { say: 'Harbour Front adds five seats.', do: 'click', target: 'cell:Harbour Front/seats', pause: 400 },
                    { say: 'Type 60 straight into the cell.', do: 'type', text: '60', pause: 300 },
                    { say: 'Type 60 straight into the cell.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Both changes wait for Save in the ribbon.', do: 'show', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Make the Delivery switch save at once', 'Save each change at once'],
        },
    ],
}
