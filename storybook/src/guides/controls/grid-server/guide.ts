import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Big data on the server',
    lead: 'A provider over your API keeps the records on your server, and the grid asks it for each page.',
    iconName: 'Database',
    imports: "import { ClientSideGrid, ServerSideGrid, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'data-providers', 'dataset-control'],
    sections: [
        {
            title: 'Every sort is a request',
            text: 'Sorting, filtering, search and paging go to your server, and the grid waits for each answer.',
            example: 'requests',
            demo: {
                steps: [
                    { say: 'Open the Amount column menu.', do: 'click', target: 'header:amount', pause: 800 },
                    { say: 'Sort the largest orders first.', do: 'click', target: 'text:Sort larger to smaller', pause: 300 },
                    { say: 'The grid waits for the server.', do: 'show', target: 'text:Asking the server…', pause: 1200 },
                    { say: 'The footer shows the request it sent.', do: 'show', target: 'text:Last asked for', pause: 2000 },
                ],
            },
            suggestions: ['Show 100 orders a page', 'Open sorted by Ordered on, newest first'],
        },
        {
            title: 'Groups that load when opened',
            text: 'Groups fetch their rows only when they open, and their totals come from the server too.',
            example: 'lazy-groups',
            demo: {
                steps: [
                    { say: 'Germany holds 1,623 orders. Open it.', do: 'click', target: '.ag-row[row-id="group_Germany"] button[aria-label="Expand"]', pause: 200 },
                    { say: 'A loading row shows while the server sends its orders.', do: 'show', target: 'cell:Germany/amount', pause: 1500 },
                    { say: 'Open the Status menu.', do: 'click', target: 'header:status', pause: 1000 },
                    { say: 'Group by status as well: each country splits when opened.', do: 'click', target: 'text:Group', pause: 2500 },
                ],
            },
            suggestions: ['Group by Customer inside each country', 'Show the average amount of each country instead of the sum'],
        },
    ],
}
