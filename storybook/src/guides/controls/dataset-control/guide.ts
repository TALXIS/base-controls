import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Dataset control',
    lead: 'The frame around a list of records. It loads them from a data provider and adds views, search, paging and commands around whatever draws them, such as a grid, a checklist or a map. Use it for every list.',
    iconName: 'Table',
    imports: "import { DatasetControl, ClientSideGrid } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout', 'grid'],
    usedIn: ['Store openings', 'Sales pipeline', 'Trip planner', 'Launch checklist'],
    sections: [
        {
            title: 'A list of your records',
            text: '`onLoad` returns a data provider, here a `MemoryDataProvider` over an array. `DatasetControl.Body` holds what draws the records: a `ClientSideGrid`.',
            example: 'basics',
            suggestions: ['Add a column for the ticket number', 'Sort the tickets by the date they were opened, newest first'],
        },
        {
            title: 'Views the user can switch between',
            text: 'Return `getViews` and `getView` from `onLoad` and add a `ViewSwitcher`. Each view sets its own filter and columns. Pick "High priority" to see it.',
            example: 'views',
            suggestions: ['Add a view of the tickets assigned to Anna Novak', 'Open the High priority view first'],
        },
        {
            title: 'Search the list',
            text: '`QuickFind` searches the columns in the provider\'s `QuickFindColumns`. Type "Contoso" and press Enter: the count below follows the search.',
            example: 'quick-find',
            suggestions: ['Search the assignee column too', 'Show the search box on the left'],
        },
        {
            title: 'Page through a long list',
            text: 'Give the provider a `pageSize`, then add `Pagination` and `PageSizeSwitcher` to the footer. Move to the next page, or show 10 tickets a page.',
            example: 'paging',
            suggestions: ['Start with 10 tickets a page', 'Offer 50 tickets a page as well'],
        },
        {
            title: 'Arrange the parts around the records',
            text: 'Place the parts in the header and footer, `Start` on the left and `End` on the right. Your own components go there too, such as the selection count, and read the provider with `useDataProviderEvents`.',
            example: 'layout',
            suggestions: ['Show how many of the selected tickets are high priority', 'Make the message a warning'],
        },
        {
            title: 'Pick up where the user left off',
            text: 'With a `stateKey` the control keeps its search, sorting, page and selection in the nearest `StateProvider`. Search or move to page 2, close the list and open it again.',
            example: 'state',
            suggestions: ['Keep the state in localStorage so it survives a page reload', 'Keep the grid\'s scroll position too'],
        },
    ],
}
