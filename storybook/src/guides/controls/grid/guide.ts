import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Grid',
    lead: 'A table of records that draws each value the way its type needs: tags for option sets, links, dates and money in the user\'s format. It sits in a `DatasetControl`, and you turn on sorting, filtering, editing, selection, grouping and totals one by one.',
    iconName: 'GridViewMedium',
    imports: "import { ClientSideGrid, createEditingModule, createSortingModule } from '@talxis/base-controls'",
    knowledge: ['grid', 'dataset-control', 'data-providers', 'extension-model'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Columns for every kind of value',
            text: 'Each column\'s `dataType` decides how its values look. Option sets show as coloured tags with `enableOptionSetColors`, and the primary column links to the record.',
            example: 'columns',
            suggestions: ['Add a Notes column with text on several lines', 'Make the Deal column narrower'],
        },
        {
            title: 'Sort and filter by any column',
            text: 'Add `createSortingModule` and `createFilteringModule`. Click a column\'s header to open its menu: sort from it, or choose Filter By to show only the rows that match.',
            example: 'sorting-and-filtering',
            suggestions: ['Open with the biggest deals first', 'Stop the Contact column from being filtered'],
        },
        {
            title: 'Rows the user can edit',
            text: 'With `createEditingModule`, double-click a cell to change it. Changes wait until you press Save in the ribbon, or Discard changes to drop them. Try a probability over 100.',
            example: 'editing',
            suggestions: ['Save every change as soon as it is made', 'Refuse a value over 50,000 unless the deal is Won'],
        },
        {
            title: 'Rows the user can pick',
            text: '`createRowSelectionModule` adds a tick box to each row. The selection lives on the provider, so the footer can add up the deals you tick.',
            example: 'selection',
            suggestions: ['Let the user pick only one deal at a time', 'Show the names of the selected deals'],
        },
        {
            title: 'Groups and totals',
            text: '`createGroupingModule` and `createAggregationModule` group the rows and add totals. Here the deals open grouped by stage with the value of each stage. Use a column\'s menu to group or total by another column.',
            example: 'grouping',
            suggestions: ['Group by account manager instead', 'Show the average probability of each stage'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'A hook on the editing module\'s `locks` decides which rows the user may change. Won and lost deals are locked here: double-click one and nothing opens.',
            example: 'locking',
            suggestions: ['Lock only the Value column of won deals', 'Lock deals that close in the past'],
        },
        {
            title: 'Change how a column draws its values',
            text: 'A column\'s `columnControl` slot is handed the cell\'s props and `defaultRender`, the grid\'s own drawing. Hand the props back changed and the cell keeps everything else: here the text slot inside the default adds a percent sign to each probability. To draw the value as something else entirely, see Slots.',
            example: 'cell-slot',
            suggestions: ['Write the probability of won deals as Won', 'Write each close date as the number of days left'],
        },
    ],
}
