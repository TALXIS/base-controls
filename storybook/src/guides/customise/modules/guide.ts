import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Modules',
    lead: 'A module is a feature a control loads as it mounts: switch on built-in ones, or pack your own.',
    iconName: 'Puzzle',
    imports: "import { ClientSideGrid, createEditingModule, IGridModule } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'grid', 'dataset-control', 'data-providers'],
    usedIn: ['Sales pipeline', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Switch features on and off',
            text: 'Selection, editing, sorting, filters, groups and totals are modules: the grid has only those you pass.',
            example: 'built-in',
            demo: {
                highlights: [{ target: 'text:Grouping', label: 'One module each' }, { target: 'row:Europe', label: 'Grouping module' }],
                steps: [
                    { say: 'Grouping and Totals are on: orders by region, with a sum.', do: 'show', target: 'row:Europe' },
                    { say: 'Switch Grouping off: the grid loads without it.', do: 'click', target: 'text:Grouping', pause: 2000 },
                    { say: 'Switch Totals off: the sum row goes too.', do: 'click', target: 'text:Totals', pause: 2000 },
                    { say: 'Switch Grouping back on.', do: 'click', target: 'text:Grouping', pause: 2500 },
                ],
            },
            suggestions: ['Switch on cell selection and copy and paste', 'Group the orders by customer instead'],
        },
        {
            title: 'A module of your own',
            text: 'Pack your hooks into one function with parameters, and pass it to any grid in your app.',
            example: 'own',
            demo: {
                highlights: [{ target: 'cell:VPN drops/subject', label: 'Closed: greyed and locked' }],
                steps: [
                    { say: 'Your module greys out and locks resolved and closed tickets.', do: 'show', target: 'row:VPN drops' },
                    { say: 'Double-click its agent: nothing opens.', do: 'doubleClick', target: 'cell:VPN drops/agent' },
                    { say: 'Its status stays open: reopen the ticket…', do: 'doubleClick', target: 'cell:VPN drops/status', pause: 500 },
                    { say: 'Its status stays open: reopen the ticket…', do: 'type', text: 'Open', pause: 500 },
                    { say: 'Its status stays open: reopen the ticket…', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'Reopened, so the whole ticket can be edited again.', do: 'show', target: 'row:VPN drops', pause: 2500 },
                ],
            },
            suggestions: ['Also lock tickets opened more than 30 days ago', 'Leave the agent editable on finished tickets'],
        },
        {
            title: 'A module with its own UI',
            text: 'A module can keep state and draw inside the grid: this one tracks spending against a budget.',
            example: 'state',
            demo: {
                highlights: [{ target: 'text:Team budget', label: 'Drawn by your module' }],
                steps: [
                    { say: 'Your module adds up the amounts and draws the bar.', do: 'show', target: 'text:Team budget' },
                    { say: 'Book a pricier flight…', do: 'doubleClick', target: 'cell:Flight to the Lisbon summit/amount', pause: 400 },
                    { say: 'Book a pricier flight…', do: 'type', text: '2900', pause: 300 },
                    { say: 'Book a pricier flight…', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The module hears the change: the team is over budget.', do: 'show', target: 'text:Over budget', pause: 2500 },
                ],
            },
            suggestions: ['Show what is left of the budget in the bar', 'Add up only the Travel expenses'],
        },
    ],
}
