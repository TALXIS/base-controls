import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Rows, columns and selection',
    lead: 'Rows that grow to fit long text, columns that stay in place, and selection on your terms.',
    iconName: 'CheckList',
    imports: "import { Grid, createRowSelectionModule, IGrid } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model', 'data-providers'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Long text that wraps',
            text: 'Multi-line text wraps in the cell, and the user can drag a row taller to read the rest.',
            example: 'wrap',
            demo: {
                steps: [
                    { say: 'Tom left a short review on one line.', do: 'show', target: 'cell:Tom Hughes/comment', pause: 1200 },
                    { say: 'Double-click it to say more.', do: 'doubleClick', target: 'cell:Tom Hughes/comment', pause: 500 },
                    { say: 'Type a longer review.', do: 'type', text: 'Grinds evenly, but it is loud. My flat is small, so I grind the beans the night before and keep them in a jar.', pause: 400 },
                    { say: 'Enter, and the cell wraps the new text onto a second line.', do: 'press', text: 'Enter', pause: 2000 },
                    { say: 'Past two lines it ends in an ellipsis: drag the row taller to read the rest.', do: 'show', target: 'cell:Jonas Becker/comment', pause: 2200 },
                    { say: 'Save keeps the longer review.', do: 'click', target: 'text:Save', pause: 1200 },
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
                    { say: 'A year of sales is too wide to fit. Scroll across to December.', do: 'show', target: 'cell:Old Town Roastery/dec', pause: 1800 },
                    { say: 'Store stayed on the left, and the Year total on the right.', do: 'show', target: 'cell:Old Town Roastery/total', pause: 1500 },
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
                    { say: 'A call round needs every open deal. Litware is won, so its box stays empty.', do: 'click', target: 'cell:Litware/__checkbox__virtual', pause: 1500 },
                    { say: 'Tick the box in the header to pick them all.', do: 'click', target: 'header:__checkbox__virtual', pause: 900 },
                    { say: 'Nine open deals are picked. Won and lost ones are left out.', do: 'show', target: 'text:9 open deals picked', pause: 1600 },
                    { say: 'Woodgrove is lost, so it stays out too.', do: 'show', target: 'cell:Woodgrove/__checkbox__virtual', pause: 1600 },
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
                    { say: 'Who covers support this week? Pick Greta.', do: 'click', target: 'cell:Greta Lund/__checkbox__virtual', pause: 900 },
                    { say: 'Chloé is dropped, and your card shows Greta.', do: 'show', target: 'text:greta.lund@contoso.example', pause: 1400 },
                    { say: 'Greta is away. Pick Farid instead.', do: 'click', target: 'cell:Farid Haddad/__checkbox__virtual', pause: 900 },
                    { say: 'Still one row, and the card follows.', do: 'show', target: 'text:farid.haddad@contoso.example', pause: 1800 },
                ],
            },
            suggestions: ['Show the department colour on the card', 'Open the card in a side panel'],
        },
    ],
}
