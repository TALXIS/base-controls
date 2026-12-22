import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Hooks',
    lead: 'A hook is your rule inside a control: how cells look, which rows lock, what a click does.',
    iconName: 'Plug',
    imports: "import { Grid, IDatasetControl, IGrid } from '@talxis/frontend'",
    knowledge: ['extending', 'grid-customize', 'grid', 'dataset-control', 'ribbon'],
    usedIn: ['Sales pipeline', 'Store openings', 'New starters'],
    sections: [
        {
            title: 'Colour cells by a rule',
            text: 'Ten lines of code: sold-out products turn red, low stock turns orange.',
            example: 'colour',
            demo: {
                steps: [
                    { say: 'Forty birch desks arrive at last. Put them into stock…', do: 'doubleClick', target: 'cell:Birch standing desk/stock', pause: 400 },
                    { say: 'Forty birch desks arrive at last. Put them into stock…', do: 'type', text: '40', pause: 300 },
                    { say: '…and the red is gone.', do: 'press', text: 'Enter', pause: 2000 },
                    { say: 'Then a customer buys the last three elm desks…', do: 'doubleClick', target: 'cell:Elm writing desk/stock', pause: 400 },
                    { say: 'Then a customer buys the last three elm desks…', do: 'type', text: '0', pause: 300 },
                    { say: '…and that row turns red. Your rule runs on every change.', do: 'press', text: 'Enter', pause: 300 },
                    { say: '…and that row turns red. Your rule runs on every change.', do: 'show', target: 'row:Elm writing desk', pause: 2600 },
                ],
            },
            suggestions: ['Colour products over 500 in purple', 'Make the whole row of a low-stock product orange'],
        },
        {
            title: 'Decide what a click opens',
            text: 'Clicking a name opens the record. Your hook can open a panel of your own in its place.',
            example: 'open',
            demo: {
                steps: [
                    { say: 'You need to reach Zofia in Sales. Click her name.', do: 'click', target: 'text:Zofia Wiśniewska', pause: 600 },
                    { say: 'Your own panel opens, with her number and a button to call.', do: 'show', target: 'text:Call', pause: 2600 },
                    { say: 'Close it, and the list is just as you left it.', do: 'click', target: '.ms-Panel-closeButton', pause: 1800 },
                ],
            },
            suggestions: ['Show the panel for a click anywhere in the row', 'Open Finance employees in a new browser tab instead'],
        },
        {
            title: 'Add your own commands',
            text: 'Your hook changes the ribbon: here Mark done appears as soon as tasks are ticked.',
            example: 'ribbon',
            demo: {
                highlights: [{ target: 'text:Mark 2 done', label: 'Added by your hook' }],
                steps: [
                    { say: 'The invitations went out as well. Tick them…', do: 'click', target: 'cell:Send the invitations/__checkbox__virtual', pause: 800 },
                    { say: '…and your command counts three.', do: 'show', target: 'text:Mark 3 done', pause: 1200 },
                    { say: 'Press it: three tasks are done in one go.', do: 'click', target: 'text:Mark 3 done', pause: 800 },
                    { say: 'Press it: three tasks are done in one go.', do: 'press', text: 'Escape', pause: 100 },
                    { say: 'Nothing is ticked any more, so the command is gone too.', do: 'show', target: 'cell:Send the invitations/status', pause: 2500 },
                ],
            },
            suggestions: ['Add a Delete command for the selected tasks', 'Leave Mark done out while a selected task is already done'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'Delivered shipments lock on their own, while their notes stay open.',
            example: 'lock',
            demo: {
                highlights: [{ target: 'cell:SH-2042/shipment', label: 'Delivered: locked' }],
                steps: [
                    { say: 'SH-2042 is delivered. Double-click its weight: nobody can change it now.', do: 'doubleClick', target: 'cell:SH-2042/weight', pause: 2000 },
                    { say: 'But where did the driver leave SH-2044? Its notes are still open.', do: 'doubleClick', target: 'cell:SH-2044/notes', pause: 500 },
                    { say: 'But where did the driver leave SH-2044? Its notes are still open.', do: 'type', text: 'Left with the neighbour', pause: 300 },
                    { say: 'But where did the driver leave SH-2044? Its notes are still open.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Also lock shipments whose ETA has passed', 'Leave the weight editable on delayed shipments only'],
        },
        {
            title: 'Refuse a wrong value',
            text: 'Your rule marks a wrong value with your reason, and it cannot be saved until it is right.',
            example: 'validate',
            demo: {
                steps: [
                    { say: 'Somebody gave INV-1043 a discount of 25%. Your limit is 15%.', do: 'hover', target: 'cell:INV-1043/discount', pause: 2200 },
                    { say: 'Bring it down to 10…', do: 'doubleClick', target: 'cell:INV-1043/discount', pause: 400 },
                    { say: 'Bring it down to 10…', do: 'type', text: '10', pause: 300 },
                    { say: '…and the mark goes.', do: 'press', text: 'Enter', pause: 1600 },
                    { say: 'Now try 30 on another invoice: it is marked at once.', do: 'doubleClick', target: 'cell:INV-1045/discount', pause: 400 },
                    { say: 'Now try 30 on another invoice: it is marked at once.', do: 'type', text: '30', pause: 300 },
                    { say: 'Now try 30 on another invoice: it is marked at once.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Now try 30 on another invoice: it is marked at once.', do: 'show', target: 'cell:INV-1045/discount', pause: 2500 },
                ],
            },
            suggestions: ['Refuse an invoice amount over 10,000', 'Refuse an issue date in the future'],
        },
    ],
}
