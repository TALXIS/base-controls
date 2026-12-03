import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views, search and paging',
    lead: 'The parts that decide which records the user sees: views with their own filter and columns, a search box and paging. Each is one component in the header or footer, and each works on the provider for you.',
    iconName: 'Filter',
    imports: "import { DatasetControl, ClientSideGrid, IDatasetControlViewsStore } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Views the user can switch between',
            text: 'Return `getViews` and `getView` from `onLoad` and add a `ViewSwitcher`. Each view sets its own filter and columns. Pick High priority, then Resolved: the rows and the columns change.',
            example: 'views',
            suggestions: ['Add a view of the tickets assigned to Anna Novak', 'Open the High priority view first'],
        },
        {
            title: 'Search the list',
            text: '`QuickFind` searches the columns in the provider\'s `QuickFindColumns`. Type "Contoso" and press Enter: the count below follows the search. The cross clears it.',
            example: 'quick-find',
            suggestions: ['Search the assignee column too', 'Show the search box on the left'],
        },
        {
            title: 'Page through a long list',
            text: 'Give the provider a `pageSize`, then add `Pagination` and `PageSizeSwitcher` to the footer. Move to the next or the last page, type a page number, or show 10 tickets a page.',
            example: 'paging',
            suggestions: ['Start with 10 tickets a page', 'Offer 50 tickets a page as well'],
        },
    ],
}
