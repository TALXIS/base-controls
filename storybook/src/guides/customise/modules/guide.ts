import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Modules',
    lead: 'A module is a feature a control loads: switch on built-in ones, or pack your own.',
    iconName: 'Puzzle',
    imports: "import { Grid, createEditingModule, IGridModule } from '@talxis/frontend'",
    knowledge: ['extending', 'grid', 'grid-customize', 'dataset-control', 'data'],
    usedIn: ['Sales pipeline', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Take only the features you need',
            text: 'Grouping, totals, editing: each is a module, and a grid has only the ones you give it.',
            example: 'built-in',
            demo: {
                steps: [
                    { say: 'Six modules make this grid. Without them it is a plain, light list…', do: 'click', target: 'text:All off', pause: 2400 },
                    { say: '…so build it up again. Grouping puts the orders under their regions.', do: 'click', target: 'text:Grouping', pause: 2400 },
                    { say: 'Totals add up every region, and all of them below.', do: 'click', target: 'text:Totals', pause: 2400 },
                    { say: 'Selection adds the checkboxes. You pay only for what you use.', do: 'click', target: 'text:Selection', pause: 2600 },
                ],
            },
            suggestions: ['Add cell selection and copy and paste', 'Group the orders by customer instead'],
        },
        {
            title: 'A module of your own',
            text: 'Write a feature once and give it to any grid: here, finished rows turn green and lock.',
            example: 'own',
            demo: {
                steps: [
                    { say: 'One module, two lists: closed tickets here…', do: 'show', target: 'row:VPN drops', pause: 1600 },
                    { say: '…and paid invoices there. Both are green and locked.', do: 'show', target: 'row:INV-771', pause: 1800 },
                    { say: 'The VPN drops again. The ticket\'s status is left editable: open it.', do: 'doubleClick', target: 'cell:VPN drops/status', pause: 500 },
                    { say: 'The VPN drops again. The ticket\'s status is left editable: open it.', do: 'type', text: 'Open', pause: 500 },
                    { say: 'Open again: no longer green, and free to edit.', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'Open again: no longer green, and free to edit.', do: 'show', target: 'row:VPN drops', pause: 2500 },
                ],
            },
            suggestions: ['Also finish invoices under 1,000', 'Let paid invoices change their amount'],
        },
        {
            title: 'A module with its own bar',
            text: 'A module can draw in the grid too: this one keeps the team inside its budget.',
            example: 'state',
            demo: {
                steps: [
                    { say: 'The team still has $1,130 to spend.', do: 'show', target: 'text:left in the team budget', pause: 1800 },
                    { say: 'The flight to Lisbon got pricier: make it 2,900.', do: 'doubleClick', target: 'cell:Flight to the Lisbon summit/amount', pause: 400 },
                    { say: 'The flight to Lisbon got pricier: make it 2,900.', do: 'type', text: '2900', pause: 300 },
                    { say: 'The flight to Lisbon got pricier: make it 2,900.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Over budget. The module added it up and turned its bar red.', do: 'show', target: 'text:Over budget', pause: 2600 },
                ],
            },
            suggestions: ['Turn the bar orange at 90 percent', 'Add up only the Travel expenses'],
        },
    ],
}
