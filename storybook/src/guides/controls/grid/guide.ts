import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Grid',
    lead: 'A table of records that draws each value the way its type needs: tags for option sets, links, dates and money in the user\'s format. It sits in a `DatasetControl`, and you turn on sorting, filtering, editing, selection, grouping and totals one by one.',
    iconName: 'GridViewMedium',
    imports: "import { ClientSideGrid, createEditingModule, createRowSelectionModule } from '@talxis/base-controls'",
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
            title: 'Rows the user can edit',
            text: 'With `createEditingModule`, double-click a cell to change it and press Enter or Tab to move on. Changes wait for Save in the ribbon, or Discard changes drops them. Type a probability over 100: the cell turns red and Save keeps that deal back.',
            example: 'editing',
            suggestions: ['Save every change as soon as it is made', 'Refuse a value over 50,000 unless the deal is Won'],
        },
        {
            title: 'Rows the user can pick',
            text: '`createRowSelectionModule` adds a tick box to each row. The selection lives on the provider, so the footer can add up the deals you tick. The box in the header ticks or clears them all.',
            example: 'selection',
            suggestions: ['Let the user pick only one deal at a time', 'Show the names of the selected deals'],
        },
    ],
}
