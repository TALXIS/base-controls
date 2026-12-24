import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Grid',
    lead: 'A table for business data: sort, filter, total and edit thousands of records in place.',
    iconName: 'GridViewMedium',
    imports: "import { Grid, createEditingModule, createSortingModule } from '@talxis/frontend'",
    knowledge: ['grid', 'dataset-control', 'data', 'extending'],
    usedIn: ['Customer orders', 'Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Thousands of rows, ready to work in',
            text: 'Sort, filter, total and edit 5,000 orders, with a progress bar and a colour rule of your own.',
            example: 'orders',
            demo: {
                steps: [
                    { say: '5,000 orders in one grid. Click a cell…', do: 'click', target: 'cell:Fabrikam/customer', pause: 700 },
                    { say: '…press Ctrl+Down, and you are at the last one.', do: 'press', text: 'Control+ArrowDown', pause: 1800 },
                    { say: 'Money is stuck in orders on hold. Filter Status to see them.', do: 'click', target: 'header:status', pause: 700 },
                    { say: 'Money is stuck in orders on hold. Filter Status to see them.', do: 'click', target: 'text:Filter By', pause: 700 },
                    { say: 'Money is stuck in orders on hold. Filter Status to see them.', do: 'click', target: '.ms-ComboBox-option:nth-child(4) label', pause: 500 },
                    { say: 'Money is stuck in orders on hold. Filter Status to see them.', do: 'click', target: 'text:Filter By', pause: 300 },
                    { say: 'Money is stuck in orders on hold. Filter Status to see them.', do: 'click', target: 'text:Apply', pause: 1000 },
                    { say: 'The total under the grid follows. Now the largest first.', do: 'click', target: 'header:amount', pause: 700 },
                    { say: 'The total under the grid follows. Now the largest first.', do: 'click', target: 'text:Sort larger to smaller', pause: 1500 },
                    { say: 'Contoso has the biggest, and it is paid now. Set it to Packing.', do: 'doubleClick', target: 'cell:$29,910.00/status', pause: 1000 },
                    { say: 'Contoso has the biggest, and it is paid now. Set it to Packing.', do: 'click', target: '.ms-ComboBox-option:nth-child(2)', pause: 900 },
                    { say: 'The green tick says the order is saved.', do: 'show', target: 'cell:$29,910.00/recordSaveStatus', pause: 1800 },
                ],
            },
            suggestions: ['Turn the whole row red when an order is on hold', 'Show the average amount instead of the sum', 'Add a Notes column with text on several lines'],
        },
        {
            title: 'The right field in every cell',
            text: 'A double click opens a list, a calendar, a number box or tick boxes, whichever fits.',
            example: 'editing',
            demo: {
                highlights: [{ target: 'cell:Fabrikam/discount', label: 'At most 30%' }],
                steps: [
                    { say: 'Fabrikam\'s invoice goes out today. Its status opens as a list.', do: 'doubleClick', target: 'cell:Fabrikam/status', pause: 1100 },
                    { say: 'Fabrikam\'s invoice goes out today. Its status opens as a list.', do: 'click', target: '.ms-ComboBox-option:nth-child(2)', pause: 700 },
                    { say: 'They asked for two more weeks. The due date opens a calendar.', do: 'doubleClick', target: 'cell:Fabrikam/due', pause: 1300 },
                    { say: 'They asked for two more weeks. The due date opens a calendar.', do: 'click', target: 'td:not([aria-hidden="true"]) > button[aria-label^="20, "]', pause: 900 },
                    { say: 'Their 45% discount is over the 30% cap, and marked. Type 25.', do: 'doubleClick', target: 'cell:Fabrikam/discount', pause: 600 },
                    { say: 'Their 45% discount is over the 30% cap, and marked. Type 25.', do: 'type', text: '25', pause: 300 },
                    { say: 'Their 45% discount is over the 30% cap, and marked. Type 25.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'Save sends all three changes in one go.', do: 'click', target: 'text:Save', pause: 2400 },
                ],
            },
            suggestions: ['Save every change as soon as it is made', 'Refuse a discount over 10% on drafts'],
        },
        {
            title: 'Rows the user can pick',
            text: 'Tick boxes pick rows, and anything on the page can read what is picked.',
            example: 'selection',
            demo: {
                steps: [
                    { say: 'One van takes 50 kg, and two parcels are on it.', do: 'show', target: 'text:of the van\'s 50 kg', pause: 1500 },
                    { say: 'Prague is express, so its 31 kg must go today.', do: 'click', target: 'cell:Prague/__checkbox__virtual', pause: 1000 },
                    { say: 'Too heavy, the footer says at once.', do: 'show', target: 'text:too heavy', pause: 1600 },
                    { say: 'Warsaw has six days left. Take its 8.7 kg off.', do: 'click', target: 'cell:Warsaw/__checkbox__virtual', pause: 1000 },
                    { say: 'Now it fits, and both express parcels are on the van.', do: 'show', target: 'text:of the van\'s 50 kg', pause: 2200 },
                ],
            },
            suggestions: ['Let the user pick only one parcel at a time', 'List the destinations of the picked parcels'],
        },
        {
            title: 'Your rules colour it, your buttons act on it',
            text: 'Two small hooks: one colours rows and cells by their values, one adds a button to a cell.',
            example: 'rules',
            demo: {
                highlights: [{ target: 'cell:Prague/weight', label: 'Over 20 kg' }],
                steps: [
                    { say: 'Delayed parcels are red, and anything over 20 kg is orange.', do: 'show', target: 'cell:Prague/weight', pause: 1800 },
                    { say: 'Warsaw\'s parcel is weighed again: 24 kg.', do: 'doubleClick', target: 'cell:Warsaw/weight', pause: 300 },
                    { say: 'Warsaw\'s parcel is weighed again: 24 kg.', do: 'type', text: '24', pause: 300 },
                    { say: 'Warsaw\'s parcel is weighed again: 24 kg.', do: 'press', text: 'Enter', pause: 1400 },
                    { say: 'A parcel in transit offers a button. Berlin\'s has arrived: press it.', do: 'hover', target: 'cell:Berlin/status', pause: 900 },
                    { say: 'A parcel in transit offers a button. Berlin\'s has arrived: press it.', do: 'click', target: '.ag-row[row-id="s1"] .ag-cell[col-id="status"] button', pause: 900 },
                    { say: 'Delivered and saved in one click, and the button is gone.', do: 'show', target: 'cell:Berlin/status', pause: 2000 },
                ],
            },
            suggestions: ['Colour only the status cell of delayed parcels', 'Add Mark as delayed next to Delivered'],
        },
    ],
}
