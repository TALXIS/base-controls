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
                    { say: 'Quarter end: which deals in negotiation matter most? Open Stage.', do: 'click', target: 'header:stage', pause: 900 },
                    { say: 'Filter by the stages it holds. Tick Negotiate.', do: 'click', target: 'text:Filter By', pause: 900 },
                    { say: 'Filter by the stages it holds. Tick Negotiate.', do: 'click', target: '.ms-ComboBox-option:nth-child(3) label', pause: 600 },
                    { say: 'Close the list and apply.', do: 'click', target: 'text:Filter By', pause: 400 },
                    { say: 'Close the list and apply.', do: 'click', target: 'text:Apply', pause: 1200 },
                    { say: 'Three deals are left. Sort them by value, the biggest first.', do: 'click', target: 'header:value', pause: 900 },
                    { say: 'Three deals are left. Sort them by value, the biggest first.', do: 'click', target: 'text:Sort larger to smaller', pause: 900 },
                    { say: 'Contoso\'s rollout leads. The funnel and the arrow show what is applied.', do: 'show', target: 'cell:Contoso: CRM/value', pause: 2200 },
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
            text: 'Rows fold into groups, and each group adds up the columns you total.',
            example: 'grouping',
            demo: {
                steps: [
                    { say: 'Unused holiday is lost at the end of the year. Fold the teams to compare.', do: 'click', target: 'button[aria-label="Collapse one level"]', pause: 1200 },
                    { say: 'Each group adds up its holiday. Engineering holds the most.', do: 'show', target: 'cell:Engineering/holiday', pause: 1600 },
                    { say: 'Open it to see who.', do: 'click', target: '.ag-row[row-id="group_2"] button[aria-label="Expand"]', pause: 1000 },
                    { say: 'Eva alone holds 21 of its 48 days.', do: 'show', target: 'cell:Eva Svobodová/holiday', pause: 2200 },
                ],
            },
            suggestions: ['Group by office instead', 'Show the average holiday left in each department'],
        },
    ],
}
