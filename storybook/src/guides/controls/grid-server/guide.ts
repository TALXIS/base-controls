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
                highlights: [{ target: 'text:Last asked for', label: 'What the grid asked for' }],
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
                highlights: [{ target: 'row:Germany', label: 'Total from the server' }],
                steps: [
                    { say: 'Open Germany.', do: 'click', target: 'GERMANY_TOGGLE', pause: 300 },
                    { say: 'A loading row shows while its orders arrive.', do: 'show', target: 'row:Germany', pause: 1500 },
                    { say: 'Only now are its orders on the page.', do: 'show', target: 'row:Germany', pause: 1500 },
                ],
            },
            suggestions: ['Group by Customer inside each country', 'Show the average amount of each country instead of the sum'],
        },
    ],
}
