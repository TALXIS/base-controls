import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Grid',
    lead: 'A table that draws each value by its type, with editing, selection and grouping as modules.',
    iconName: 'GridViewMedium',
    imports: "import { ClientSideGrid, createEditingModule, createRowSelectionModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'dataset-control', 'data-providers', 'extension-model'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Every kind of value',
            text: 'Each column draws by its type: coloured tags, money, dates, links and yes or no.',
            example: 'columns',
            suggestions: ['Add a Notes column with text on several lines', 'Make the Deal column narrower'],
        },
        {
            title: 'Rows the user can edit',
            text: 'Each cell edits with the field of its type, and changes wait for Save.',
            example: 'editing',
            demo: {
                highlights: [{ target: 'cell:INV-2042/discount', label: 'Over the 30% cap' }],
                steps: [
                    { say: 'Discounts stop at 30%, so Fabrikam\'s 45% is marked. Click it.', do: 'click', target: 'cell:INV-2042/discount', pause: 600 },
                    { say: 'Type over it, as in a spreadsheet: 25.', do: 'press', text: '2', pause: 300 },
                    { say: 'Type over it, as in a spreadsheet: 25.', do: 'type', text: '25', pause: 300 },
                    { say: 'Enter again keeps it and moves down to Northwind.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Northwind gets 10% too, without touching the mouse.', do: 'press', text: '1', pause: 300 },
                    { say: 'Northwind gets 10% too, without touching the mouse.', do: 'type', text: '10', pause: 300 },
                    { say: 'Northwind gets 10% too, without touching the mouse.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'Both changes wait for Save, which sends them together.', do: 'click', target: 'text:Save', pause: 2000 },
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
                    { say: 'One van takes 50 kg. Two parcels are on it.', do: 'show', target: 'text:of the van\'s 50 kg', pause: 1500 },
                    { say: 'Add Prague\'s 31 kg parcel.', do: 'click', target: 'cell:SHP-10484/__checkbox__virtual', pause: 400 },
                    { say: 'Too heavy, the footer says at once.', do: 'show', target: 'text:too heavy', pause: 1600 },
                    { say: 'Take Warsaw\'s 8.7 kg off instead.', do: 'click', target: 'cell:SHP-10485/__checkbox__virtual', pause: 400 },
                    { say: 'It fits. Anything on the page can read what is picked.', do: 'show', target: 'text:of the van\'s 50 kg', pause: 2200 },
                ],
            },
            suggestions: ['Let the user pick only one shipment at a time', 'List the destinations of the picked shipments'],
        },
    ],
}
