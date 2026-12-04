import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Hooks',
    lead: 'A hook changes what a control holds or does: which rows lock, how cells look, which commands show.',
    iconName: 'Plug',
    imports: "import { ClientSideGrid, IGrid } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'grid', 'dataset-control', 'ribbon'],
    usedIn: ['Sales pipeline', 'Store openings', 'Launch checklist'],
    sections: [
        {
            title: 'Lock rows by a rule',
            text: 'Row and cell hooks decide what the user may change: delivered shipments lock, all but their notes.',
            example: 'lock',
            demo: {
                highlights: [{ target: 'cell:SH-2042/shipment', label: 'Delivered: locked' }, { target: 'cell:SH-2042/notes', label: 'Notes stay open' }],
                steps: [
                    { say: 'Your row hook locks every delivered shipment.', do: 'show', target: 'cell:SH-2042/shipment' },
                    { say: 'Double-click its weight: nothing opens.', do: 'doubleClick', target: 'cell:SH-2042/weight' },
                    { say: 'Your cell hook leaves its notes open.', do: 'doubleClick', target: 'cell:SH-2044/notes', pause: 500 },
                    { say: 'Your cell hook leaves its notes open.', do: 'type', text: 'Left with the neighbour', pause: 300 },
                    { say: 'Your cell hook leaves its notes open.', do: 'press', text: 'Enter', pause: 2000 },
                ],
            },
            suggestions: ['Also lock shipments whose ETA has passed', 'Leave the weight editable on delayed shipments only'],
        },
        {
            title: 'Check values as they change',
            text: 'A validation hook marks a wrong value with a reason, and Save holds the record back.',
            example: 'validate',
            demo: {
                highlights: [{ target: 'cell:INV-1043/discount', label: '25%: over your limit' }],
                steps: [
                    { say: 'Your rule: a discount over 15% needs approval. INV-1043 breaks it.', do: 'show', target: 'cell:INV-1043/discount' },
                    { say: 'Bring it down to 10%…', do: 'doubleClick', target: 'cell:INV-1043/discount', pause: 400 },
                    { say: 'Bring it down to 10%…', do: 'type', text: '10', pause: 300 },
                    { say: 'Bring it down to 10%…', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Valid again. Now give INV-1045 a 30% discount…', do: 'doubleClick', target: 'cell:INV-1045/discount', pause: 400 },
                    { say: 'Valid again. Now give INV-1045 a 30% discount…', do: 'type', text: '30', pause: 300 },
                    { say: 'Valid again. Now give INV-1045 a 30% discount…', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The hook marks it at once.', do: 'show', target: 'cell:INV-1045/discount', pause: 2500 },
                ],
            },
            suggestions: ['Refuse an invoice amount over 10,000', 'Refuse an issue date in the future'],
        },
        {
            title: 'Decide what opening does',
            text: 'Clicking a name opens the record; a hook can open your own panel in its place.',
            example: 'open',
            demo: {
                highlights: [{ target: 'text:Eva Horáková', label: 'Opens your panel' }],
                steps: [
                    { say: 'Click an employee\'s name.', do: 'click', target: 'text:Zofia Wiśniewska', pause: 600 },
                    { say: 'Your hook handles it and opens a panel of your own.', do: 'show', target: 'text:Account executive', pause: 2500 },
                    { say: 'Close it, and open another.', do: 'click', target: '.ms-Panel-closeButton', pause: 600 },
                    { say: 'Close it, and open another.', do: 'click', target: 'text:Ingrid Dahl', pause: 2500 },
                ],
            },
            suggestions: ['Add a Send email button to the panel', 'Open Finance employees in a new browser tab instead'],
        },
        {
            title: 'Colour cells by a rule',
            text: 'A theme hook tints any cell: sold-out products turn red, low stock turns orange.',
            example: 'colour',
            demo: {
                highlights: [{ target: 'cell:Birch standing desk/stock', label: 'Sold out' }, { target: 'cell:Copper pendant lamp/stock', label: 'Below reorder level' }],
                steps: [
                    { say: 'Your hook colours each cell from its record.', do: 'show', target: 'cell:Birch standing desk/stock' },
                    { say: 'Sell the last Elm desks: set the stock to 0…', do: 'doubleClick', target: 'cell:Elm writing desk/stock', pause: 400 },
                    { say: 'Sell the last Elm desks: set the stock to 0…', do: 'type', text: '0', pause: 300 },
                    { say: 'Sell the last Elm desks: set the stock to 0…', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The colours follow the new value.', do: 'show', target: 'row:Elm writing desk', pause: 2500 },
                ],
            },
            suggestions: ['Colour products over 500 in purple', 'Make the whole row of a low-stock product orange'],
        },
        {
            title: 'Add your own commands',
            text: 'A ribbon hook changes its commands: here Mark done appears as soon as tasks are selected.',
            example: 'ribbon',
            demo: {
                highlights: [{ target: 'text:Mark 2 done', label: 'Added by your hook' }],
                steps: [
                    { say: 'Two tasks are selected, so your hook adds Mark 2 done.', do: 'show', target: 'text:Mark 2 done' },
                    { say: 'Select one more…', do: 'click', target: 'cell:Send the invitations/__checkbox__virtual', pause: 800 },
                    { say: 'The command follows the selection.', do: 'show', target: 'text:Mark 3 done' },
                    { say: 'Run it.', do: 'click', target: 'text:Mark 3 done', pause: 800 },
                    { say: 'Three tasks are done, and the command goes with the selection.', do: 'show', target: 'cell:Send the invitations/status', pause: 2500 },
                ],
            },
            suggestions: ['Add a Delete command for the selected tasks', 'Leave Mark done out while a selected task is already done'],
        },
        {
            title: 'Take a hook off again',
            text: 'Adding a hook returns its remover, so a rule can come and go while the grid stays.',
            example: 'remove',
            demo: {
                highlights: [{ target: 'cell:Brno Vaňkovka/sales', label: 'Your hook\'s tint' }, { target: '.ms-Toggle', label: 'Removes the hook' }],
                steps: [
                    { say: 'A hook tints the stores over target.', do: 'show', target: 'cell:Brno Vaňkovka/sales' },
                    { say: 'Switch it off: the hook comes off.', do: 'click', target: '.ms-Toggle-background', pause: 1800 },
                    { say: 'Pick purple: a new hook goes on.', do: 'click', target: 'button[title="Purple"]', pause: 1800 },
                    { say: 'Pick orange: the purple hook is swapped out.', do: 'click', target: 'button[title="Orange"]', pause: 2000 },
                ],
            },
            suggestions: ['Let the user type the target percentage to beat', 'Highlight stores under target in red instead'],
        },
    ],
}
