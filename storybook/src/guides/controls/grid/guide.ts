import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Grid',
    lead: 'A table that draws every value the way its type needs, with editing, selection, sorting and grouping as modules.',
    iconName: 'GridViewMedium',
    imports: "import { ClientSideGrid, createEditingModule, createRowSelectionModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'dataset-control', 'data-providers', 'extension-model'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Every kind of value',
            text: 'Each column\'s `dataType` decides how a value looks: coloured tags, money, dates, links and yes or no.',
            example: 'columns',
            demo: {
                highlights: [
                    { target: 'cell:Contoso: CRM/stage', label: 'Option set as a coloured tag' },
                    { target: 'cell:Contoso: CRM/name', label: 'Primary column opens the record' },
                ],
            },
            suggestions: ['Add a Notes column with text on several lines', 'Make the Deal column narrower'],
        },
        {
            title: 'Rows the user can edit',
            text: '`createEditingModule` edits each cell with the field of its type, checks it, and keeps changes until Save.',
            example: 'editing',
            demo: {
                highlights: [{ target: 'cell:INV-2042/discount', label: 'Over the 30% limit' }],
                steps: [
                    { say: 'The discount column allows up to 30%, so 45% is marked.', do: 'show', target: 'cell:INV-2042/discount' },
                    { say: 'Change it to 20%.', do: 'doubleClick', target: 'cell:INV-2042/discount', pause: 400 },
                    { say: 'Change it to 20%.', do: 'type', text: '20', pause: 300 },
                    { say: 'Change it to 20%.', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'The change waits for Save in the ribbon.', do: 'show', target: 'text:Save' },
                    { say: 'Save sends it to the provider.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Save every change as soon as it is made', 'Refuse a discount over 10% on drafts'],
        },
        {
            title: 'Rows the user can pick',
            text: '`createRowSelectionModule` adds tick boxes, and the selection lives on the provider for anything to read.',
            example: 'selection',
            demo: {
                highlights: [
                    { target: 'cell:SHP-10482/__checkbox__virtual', label: 'Picked' },
                    { target: 'text:2 selected, 21.2 kg in total', label: 'Read from the provider' },
                ],
                steps: [
                    { say: 'Two shipments are picked, and the footer adds up their weight.', do: 'show', target: 'text:2 selected, 21.2 kg in total' },
                    { say: 'Tick Prague\'s 31 kg as well.', do: 'click', target: 'cell:SHP-10484/__checkbox__virtual' },
                    { say: 'The footer follows.', do: 'show', target: 'text:3 selected, 52.2 kg in total' },
                    { say: 'The box in the header picks every row.', do: 'click', target: 'header:__checkbox__virtual', pause: 2000 },
                ],
            },
            suggestions: ['Let the user pick only one shipment at a time', 'List the destinations of the picked shipments'],
        },
    ],
}
