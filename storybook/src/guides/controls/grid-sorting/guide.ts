import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Sort, filter, group and total',
    lead: 'Sorting, filtering, grouping and totals in the column menus, done by the provider.',
    iconName: 'Org',
    imports: "import { ClientSideGrid, createSortingModule, createFilteringModule, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'data-providers', 'dataset-control'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Sort and filter by any column',
            text: 'Each column menu sorts in the words of its type and filters by the values it holds.',
            example: 'sorting-and-filtering',
            demo: {
                steps: [
                    { say: 'Click Value to open its menu of sorts and filters.', do: 'click', target: 'header:value', pause: 1200 },
                    { say: 'Sort the biggest deals to the top.', do: 'click', target: 'text:Sort larger to smaller', pause: 1500 },
                    { say: 'Woodgrove, the biggest deal, now leads the list.', do: 'show', target: 'cell:Woodgrove/value', pause: 2000 },
                ],
            },
            suggestions: ['Stop the Contact column from being filtered', 'Sort by stage, then by value'],
        },
        {
            title: 'Open sorted and filtered',
            text: 'Set a sort and a filter before the first load, and the headers show both from the start.',
            example: 'open-sorted',
            demo: {
                highlights: [{ target: 'header:due', label: 'Soonest due first' }],
                steps: [
                    { say: 'Paid invoices are filtered out. Open the Status menu.', do: 'click', target: 'header:status', pause: 1000 },
                    { say: 'Clear the filter.', do: 'click', target: 'text:Clear', pause: 1500 },
                    { say: 'The paid invoices are back, still sorted by due date.', do: 'show', target: 'cell:INV-2046/status', pause: 2000 },
                ],
            },
            suggestions: ['Show only the invoices of Contoso', 'Sort by amount, largest first'],
        },
        {
            title: 'Groups with totals',
            text: 'Rows fold into groups, and each group adds up the columns you total.',
            example: 'grouping',
            demo: {
                steps: [
                    { say: 'Open the Office column menu.', do: 'click', target: 'header:location', pause: 800 },
                    { say: 'Group by office as well.', do: 'click', target: 'text:Group', pause: 1500 },
                    { say: 'Each department now splits by office.', do: 'show', target: 'row:Engineering', pause: 2000 },
                ],
            },
            suggestions: ['Group by office instead', 'Show the average holiday left in each department'],
        },
    ],
}
