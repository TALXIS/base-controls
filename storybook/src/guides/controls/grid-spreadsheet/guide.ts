import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Work like a spreadsheet',
    lead: 'Select blocks of cells, copy them to Excel and back, and drag a corner to fill the rest.',
    iconName: 'ExcelDocument',
    imports: "import { Grid, createCellRangeSelectionModule, createClipboardModule, createEditingModule } from '@talxis/frontend'",
    knowledge: ['grid', 'extending'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Select cells, read their sum, copy them',
            text: 'Drag across cells and Ctrl+C copies them, headings too. A footer of your own adds them up.',
            example: 'select',
            demo: {
                steps: [
                    { say: 'How did four stores do in the first quarter? Start at January.', do: 'click', target: 'cell:Old Town Roastery/jan', pause: 400 },
                    { say: 'Drag down four stores, then stretch it to March with Shift and the arrows.', do: 'drag', target: 'cell:Old Town Roastery/jan', by: { x: 0, y: 126 }, pause: 700 },
                    { say: 'Drag down four stores, then stretch it to March with Shift and the arrows.', do: 'press', text: 'Shift+ArrowRight', pause: 500 },
                    { say: 'Drag down four stores, then stretch it to March with Shift and the arrows.', do: 'press', text: 'Shift+ArrowRight', pause: 900 },
                    { say: 'The footer adds them up. Ctrl+C now copies the block for Excel.', do: 'show', target: 'text:Selected cells', pause: 2600 },
                ],
            },
            suggestions: ['Show the average and the largest amount as well', 'Copy the values without the column names'],
        },
        {
            title: 'Paste from a spreadsheet',
            text: 'Ctrl+V fills a block, reading prices, numbers and dates the way each column needs.',
            example: 'paste',
            demo: {
                steps: [
                    { say: 'New prices came in a spreadsheet. This button copies three rows of it.', do: 'click', target: 'text:Copy the supplier\'s update', pause: 1200 },
                    { say: 'Pick the first price the update is about.', do: 'click', target: 'cell:A4 copy paper/price', pause: 1200 },
                    { say: 'Your turn: press Ctrl+V, and nine cells fill at once.', do: 'show', target: 'cell:A4 copy paper/price', pause: 3500 },
                ],
            },
            suggestions: ['Save each pasted row at once', 'Refuse a pasted price below 1.00'],
        },
        {
            title: 'Fill the rest by dragging a corner',
            text: 'Numbers and dates carry on by their own step, and names repeat, as in Excel.',
            example: 'fill',
            demo: {
                steps: [
                    { say: 'The Old Town Roastery gets beans every week, but only two of eight weeks are planned.', do: 'show', target: 'cell:Ben Carter/store', pause: 1500 },
                    { say: 'Select their dates, bags and drivers.', do: 'click', target: 'cell:Ben Carter/driver', pause: 400 },
                    { say: 'Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowLeft', pause: 300 },
                    { say: 'Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowLeft', pause: 300 },
                    { say: 'Select their dates, bags and drivers.', do: 'press', text: 'Shift+ArrowDown', pause: 900 },
                    { say: 'Drag the corner down: a delivery a week, five more bags each time, drivers in turn.', do: 'drag', target: '.ag-fill-handle', by: { x: 0, y: 252 }, pause: 2600 },
                    { say: 'Only one order has a number. Hold Alt and drag it down: they count up from 101.', do: 'click', target: 'cell:Week 1/order', pause: 900 },
                    { say: 'Only one order has a number. Hold Alt and drag it down: they count up from 101.', do: 'drag', target: '.ag-fill-handle', by: { x: 0, y: 294 }, hold: 'Alt', pause: 1800 },
                    { say: 'The whole season in two moves.', do: 'show', target: 'text:8 of 8 deliveries', pause: 2200 },
                ],
            },
            suggestions: ['Let the handle fill only downwards', 'Copy the last value instead of continuing a series'],
        },
    ],
}
