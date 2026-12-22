import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Rows, columns and selection',
    lead: 'Long text that wraps, columns that stay in sight, and your say in what may be picked.',
    iconName: 'CheckList',
    imports: "import { Grid, createRowSelectionModule, IGrid } from '@talxis/frontend'",
    knowledge: ['grid', 'grid-customize', 'extending', 'data'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'Long text that wraps',
            text: 'Each review shows its first two lines, and the user drags a row taller to read the rest.',
            example: 'wrap',
            demo: {
                steps: [
                    { say: 'One star for the espresso machine. What went wrong? The review is cut off.', do: 'hover', target: '.ag-row[row-id="r4"] .ag-cell[col-id="comment"]', pause: 2000 },
                    { say: 'Drag the row taller.', do: 'drag', target: '.ag-row[row-id="r4"] .ag-cell[col-id="comment"] [class*="grip-"]', by: { x: 0, y: 40 }, pause: 1200 },
                    { say: 'The steam wand broke, and the courier missed the pickup. Now you know.', do: 'show', target: '.ag-row[row-id="r4"] .ag-cell[col-id="comment"]', pause: 3000 },
                ],
            },
            suggestions: ['Make each row as tall as its review', 'Show four lines of each review'],
        },
        {
            title: 'Columns that stay in place',
            text: 'Pin a column to an edge, and it stays there while the others scroll.',
            example: 'pin',
            demo: {
                steps: [
                    { say: 'A whole year is too wide to fit. Scroll across to December.', do: 'show', target: 'cell:Old Town Roastery/dec', pause: 1800 },
                    { say: 'You still see which store it is, and whether it reached its target.', do: 'show', target: 'cell:Old Town Roastery/target', pause: 1800 },
                    { say: 'Back to January, and neither column has moved.', do: 'show', target: 'cell:Old Town Roastery/jan', pause: 1800 },
                ],
            },
            suggestions: ['Pin the Year column on the right as well', 'Pin nothing on the right'],
        },
        {
            title: 'Rows that cannot be picked',
            text: 'A rule decides which rows may be picked: here, only claims that have a receipt.',
            example: 'pick',
            demo: {
                steps: [
                    { say: 'Payday. The taxi has no receipt, so its box does not tick.', do: 'click', target: 'cell:Taxi to the airport/__checkbox__virtual', pause: 1800 },
                    { say: 'Tick the box in the header to pick all the others.', do: 'click', target: 'header:__checkbox__virtual', pause: 1200 },
                    { say: 'Five claims to pay. The two without a receipt are left out.', do: 'show', target: 'text:5 claims', pause: 2600 },
                ],
            },
            suggestions: ['Let only claims under $200 be picked', 'Allow at most three claims to be picked'],
        },
        {
            title: 'One row at a time',
            text: 'Picking a row lets go of the one before, and a card of your own shows who is picked.',
            example: 'single',
            demo: {
                steps: [
                    { say: 'Who covers support this week? Pick Greta.', do: 'click', target: 'cell:Greta Lund/__checkbox__virtual', pause: 900 },
                    { say: 'Chloé is dropped, and your card shows Greta.', do: 'show', target: '.ms-Persona', pause: 1400 },
                    { say: 'Greta is away. Pick Farid instead.', do: 'click', target: 'cell:Farid Haddad/__checkbox__virtual', pause: 900 },
                    { say: 'Still one row, and the card follows.', do: 'show', target: '.ms-Persona', pause: 1800 },
                ],
            },
            suggestions: ['Show the department colour on the card', 'Open the card in a side panel'],
        },
    ],
}
