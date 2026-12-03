import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Sort, filter, group and total',
    lead: 'Modules add sorting, filtering, grouping and totals to the column menus. Each one works on the provider, so a provider over your server sorts, filters and groups there, the same way as these twelve deals.',
    iconName: 'Org',
    imports: "import { ClientSideGrid, createSortingModule, createFilteringModule, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'data-providers', 'dataset-control'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Sort and filter by any column',
            text: 'Add `createSortingModule` and `createFilteringModule`. Click a column\'s header to open its menu: sort either way, clear the sort, or choose Filter By to show only the rows that match.',
            example: 'sorting-and-filtering',
            suggestions: ['Stop the Contact column from being filtered', 'Sort by stage, then by value'],
        },
        {
            title: 'Open sorted and filtered',
            text: 'Set the sorting and the filter on the provider in `onLoad`. Here the biggest deals come first and lost deals are left out. The headers show both, and the user can clear them from the column menus.',
            example: 'open-sorted',
            suggestions: ['Show only the deals of Anna Novak', 'Sort by close date, soonest first'],
        },
        {
            title: 'Groups and totals',
            text: '`createGroupingModule` and `createAggregationModule` group the rows and add totals. The deals open grouped by stage with the value of each stage. Fold a group away, or use a column\'s menu to group or total by another column.',
            example: 'grouping',
            suggestions: ['Group by account manager instead', 'Show the average probability of each stage'],
        },
    ],
}
