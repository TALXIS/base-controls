import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Rows, columns and selection',
    lead: 'Long text wraps and rows can be dragged taller, columns can stay in place while the rest scroll, and selection can be one row or many, with your own rule about which rows may be picked.',
    iconName: 'CheckList',
    imports: "import { ClientSideGrid, createRowSelectionModule, IGrid } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model', 'data-providers'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Long text that wraps',
            text: 'A column of `DataTypes.Multiple` wraps its text over up to six lines, and its cells have a grip on the bottom edge. Drag the grip under Contoso\'s Next step down to see the whole note. Double-click a note to edit it on several lines.',
            example: 'wrap',
            suggestions: ['Make each row as tall as its note', 'Make the Next step column wider'],
        },
        {
            title: 'Columns that stay in place',
            text: 'Set `pinned` on a column\'s definition in a `columnDefinitions` hook. Deal stays on the left and Value on the right while the columns between them scroll. Scroll the grid sideways.',
            example: 'pin',
            suggestions: ['Pin Stage on the left as well', 'Pin nothing on the right'],
        },
        {
            title: 'Rows that cannot be picked',
            text: 'A hook on the row selection\'s `selectRecords` changes what is about to be selected. Here won and lost deals are left out: tick Litware, which is won, and nothing happens. Tick the box in the header: only the open deals are picked.',
            example: 'pick',
            suggestions: ['Allow at most three deals to be picked', 'Let only Anna Novak\'s deals be picked'],
        },
        {
            title: 'One row at a time',
            text: 'With `mode: \'single\'` picking a row drops the one picked before. The footer reads the picked deal from the provider and shows its next step, which the grid leaves out. Click one row, then another.',
            example: 'single',
            suggestions: ['Show the contact\'s email below the next step', 'Pick the first deal when the list opens'],
        },
    ],
}
