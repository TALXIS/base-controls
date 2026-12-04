import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Rows, columns and selection',
    lead: 'Rows that grow to fit long text, columns that stay in place, and selection on your terms.',
    iconName: 'CheckList',
    imports: "import { ClientSideGrid, createRowSelectionModule, IGrid } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model', 'data-providers'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Long text that wraps',
            text: 'Multi-line text wraps in the cell, and the user can drag a row taller to read the rest.',
            example: 'wrap',
            demo: {
                steps: [
                    { say: 'Jonas wrote a long review.', do: 'show', target: 'cell:Jonas Becker/comment', pause: 800 },
                    { say: 'Drag the grip on its bottom edge down.', do: 'drag', target: '.ag-row[row-id="r4"] .ag-cell[col-id="comment"] [class^=grip-]', by: { x: 0, y: 60 }, pause: 1500 },
                    { say: 'Double-click to edit it on several lines.', do: 'doubleClick', target: 'cell:Jonas Becker/comment', pause: 2000 },
                    { say: 'Escape leaves it as it was.', do: 'press', text: 'Escape', pause: 1000 },
                ],
            },
            suggestions: ['Make each row as tall as its review', 'Make the Review column wider'],
        },
        {
            title: 'Columns that stay in place',
            text: 'Pinned columns stay at the edges while the columns between them scroll.',
            example: 'pin',
            demo: {
                steps: [
                    { say: 'Scroll across to December.', do: 'show', target: 'cell:Old Town Roastery/dec', pause: 1800 },
                    { say: 'Store and Year stayed where they were.', do: 'show', target: 'cell:Old Town Roastery/total', pause: 1500 },
                    { say: 'Back to January: the pinned columns never moved.', do: 'show', target: 'cell:Old Town Roastery/jan', pause: 1800 },
                ],
            },
            suggestions: ['Pin January on the left as well', 'Pin nothing on the right'],
        },
        {
            title: 'Rows that cannot be picked',
            text: 'A hook decides which rows may be selected: here, only open deals.',
            example: 'pick',
            demo: {
                steps: [
                    { say: 'Tick Fabrikam, an open deal.', do: 'click', target: 'cell:Fabrikam: Support/__checkbox__virtual', pause: 1200 },
                    { say: 'Litware is won: ticking it does nothing.', do: 'click', target: 'cell:Litware/__checkbox__virtual', pause: 1500 },
                    { say: 'Still three open deals picked.', do: 'show', target: 'text:3 open deals picked', pause: 1800 },
                ],
            },
            suggestions: ['Allow at most three deals to be picked', "Let only Anna Novak's deals be picked"],
        },
        {
            title: 'One row at a time',
            text: 'Single selection drops the row picked before, and your own part shows the one picked now.',
            example: 'single',
            demo: {
                steps: [
                    { say: 'Pick Greta instead.', do: 'click', target: 'cell:Greta Lund/__checkbox__virtual', pause: 1500 },
                    { say: 'Chloé is dropped and the card shows Greta.', do: 'show', target: 'text:greta.lund@contoso.example', pause: 2000 },
                ],
            },
            suggestions: ['Show the department colour on the card', 'Open the card in a side panel'],
        },
    ],
}
