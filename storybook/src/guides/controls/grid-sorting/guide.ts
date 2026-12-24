import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Sort, filter, group and total',
    lead: 'Every column menu sorts, filters, groups and adds up, in the words that fit its data.',
    iconName: 'Org',
    imports: "import { Grid, createSortingModule, createFilteringModule, createGroupingModule, createAggregationModule } from '@talxis/frontend'",
    knowledge: ['grid', 'data', 'dataset-control'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Sort and filter by any column',
            text: 'Dates know the next 7 days, numbers filter as greater or less, choices offer their list.',
            example: 'sorting-and-filtering',
            demo: {
                steps: [
                    { say: 'Which deals close in the next seven days? Filter Close date.', do: 'click', target: 'header:closedate', pause: 700 },
                    { say: 'Which deals close in the next seven days? Filter Close date.', do: 'click', target: 'text:Filter By', pause: 800 },
                    { say: 'Dates know today, this month and the next 7 days.', do: 'click', target: '.ms-Callout-main .ms-ComboBox', pause: 1000 },
                    { say: 'Dates know today, this month and the next 7 days.', do: 'click', target: 'text:Next 7 days', pause: 800 },
                    { say: 'Dates know today, this month and the next 7 days.', do: 'click', target: 'text:Apply', pause: 1200 },
                    { say: 'Three deals are left. Sort them by value, the largest first.', do: 'click', target: 'header:value', pause: 800 },
                    { say: 'Three deals are left. Sort them by value, the largest first.', do: 'click', target: 'text:Sort larger to smaller', pause: 1200 },
                    { say: 'Contoso first: $48,000. The funnel and the arrow show what is applied.', do: 'show', target: 'cell:Contoso: CRM/value', pause: 2600 },
                ],
            },
            suggestions: ['Stop the Close date column from being filtered', 'Sort by stage, then by value'],
        },
        {
            title: 'Open sorted and filtered',
            text: 'Open a list on what matters now. The headers show what is sorted and what is filtered out.',
            example: 'open-sorted',
            demo: {
                highlights: [{ target: 'header:due', label: 'Soonest due first' }],
                steps: [
                    { say: 'The list opens on what to chase: unpaid, the soonest due first.', do: 'show', target: 'cell:INV-2041/due', pause: 1600 },
                    { say: 'The funnel on Status says paid ones are hidden. Open its menu.', do: 'click', target: 'header:status', pause: 1000 },
                    { say: 'Clear the filter.', do: 'click', target: 'text:Clear', pause: 1200 },
                    { say: 'The paid invoices are back, and the sort by due date still holds.', do: 'show', target: 'cell:INV-2046/status', pause: 2000 },
                ],
            },
            suggestions: ['Show only the invoices of Contoso', 'Sort by amount, largest first'],
        },
        {
            title: 'Groups with totals',
            text: 'Rows fold into groups, and every group adds up the columns you total.',
            example: 'grouping',
            demo: {
                steps: [
                    { say: 'Five account managers and 40 deals. Who brings in the most?', do: 'show', target: 'cell:Eva Horák/owner', pause: 1800 },
                    { say: 'Eva does, with $189,500. Open her group to see the deals.', do: 'click', target: '.ag-row[row-index="4"] button[aria-label="Expand"]', pause: 1800 },
                    { say: 'How much of it is won? Group by Stage as well.', do: 'click', target: 'header:stage', pause: 900 },
                    { say: 'How much of it is won? Group by Stage as well.', do: 'click', target: 'text:Group', pause: 1800 },
                    { say: '$71,000 of it is won. Every stage has a sum of its own.', do: 'show', target: 'cell:Won/value', pause: 2600 },
                ],
            },
            suggestions: ['Group by stage only', 'Show the average value of each group instead'],
        },
    ],
}
