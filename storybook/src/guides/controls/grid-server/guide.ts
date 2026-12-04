import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Big data on the server',
    lead: 'The grid draws what its provider returns, so a provider over your API keeps the records on your server. Sorting, filtering, searching, paging, groups and totals become requests, and the grid shows a loading state while each one is answered.',
    iconName: 'Database',
    imports: "import { ClientSideGrid, ServerSideGrid, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'data-providers', 'dataset-control'],
    sections: [
        {
            title: 'Every sort, filter and page is a request',
            text: 'This provider stands in for an API over 20,000 orders and answers each request after half a second. The footer says what the grid asked for last. Sort by Amount, filter Country, search for "Contoso", or type 400 into the page number.',
            example: 'requests',
            suggestions: ['Show 100 orders a page', 'Open sorted by Ordered on, newest first'],
        },
        {
            title: 'Groups that load when they open',
            text: '`ServerSideGrid` asks for a group\'s records only when the user opens it, so 20,000 orders grouped by country load twelve rows first. Each total comes from the provider too. Open Germany: a loading row shows while its orders arrive. Then pick Group in the Status column\'s menu to split each country by status.',
            example: 'lazy-groups',
            suggestions: ['Group by Customer inside each country', 'Show the average amount of each country instead of the sum'],
        },
    ],
}
