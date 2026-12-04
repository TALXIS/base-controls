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
                    { say: '20,000 orders live on the server. Find Contoso\'s biggest one.', do: 'click', target: 'input[placeholder="Search records..."]', pause: 300 },
                    { say: '20,000 orders live on the server. Find Contoso\'s biggest one.', do: 'type', text: 'Contoso', pause: 300 },
                    { say: 'The search goes to the server, and the footer shows what was asked.', do: 'press', text: 'Enter', pause: 1800 },
                    { say: 'Now sort by Amount, the largest first.', do: 'click', target: 'header:amount', pause: 900 },
                    { say: 'Now sort by Amount, the largest first.', do: 'click', target: 'text:Sort larger to smaller', pause: 600 },
                    { say: 'One more request: the server sorts all 1,974 matches, not just this page.', do: 'show', target: 'text:sorted by Amount descending', pause: 2400 },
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
                    { say: 'Twelve countries with their totals, and not one of the 20,000 orders loaded yet.', do: 'show', target: 'row:Germany', pause: 1800 },
                    { say: 'Open Germany. Only now does the server send its orders.', do: 'click', target: '.ag-row[row-id="group_Germany"] button[aria-label="Expand"]', pause: 1800 },
                    { say: 'Group by Status as well.', do: 'click', target: 'header:status', pause: 900 },
                    { say: 'Group by Status as well.', do: 'click', target: 'text:Group', pause: 1600 },
                    { say: 'Germany splits by status, and the server adds up each part.', do: 'show', target: '.ag-row-group.ag-row-level-1', pause: 2200 },
                ],
            },
            suggestions: ['Group by Customer inside each country', 'Show the average amount of each country instead of the sum'],
        },
    ],
}
