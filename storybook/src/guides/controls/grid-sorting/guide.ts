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
                highlights: [{ target: 'header:value', label: 'Click a header' }],
                steps: [
                    { say: 'Click Value to open its menu.', do: 'click', target: 'header:value', pause: 800 },
                    { say: 'The same menu also filters the column.', do: 'show', target: 'text:Filter By', pause: 1000 },
                    { say: 'Sort the biggest deals to the top.', do: 'click', target: 'text:Sort larger to smaller', pause: 1500 },
                    { say: 'The arrow in the header shows the sort.', do: 'show', target: 'header:value', pause: 2000 },
                ],
            },
            suggestions: ['Stop the Contact column from being filtered', 'Sort by stage, then by value'],
        },
        {
            title: 'Open sorted and filtered',
            text: 'Set a sort and a filter before the first load, and the headers show both from the start.',
            example: 'open-sorted',
            demo: {
                highlights: [
                    { target: 'header:due', label: 'Soonest due first' },
                    { target: 'header:status', label: 'Paid invoices left out' },
                ],
            },
            suggestions: ['Show only the invoices of Contoso', 'Sort by amount, largest first'],
        },
        {
            title: 'Groups with totals',
            text: 'Rows fold into groups, and each group adds up the columns you total.',
            example: 'grouping',
            demo: {
                highlights: [{ target: 'row:Engineering', label: 'Holiday left per department' }],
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
