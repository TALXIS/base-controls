import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Extend it',
    lead: 'Draw cells your way, bring your own editor, and add columns and menu commands of your own.',
    iconName: 'Puzzle',
    imports: "import { Grid, IGrid, useGridCell, useGridField } from '@talxis/frontend'",
    knowledge: ['grid-customize', 'grid', 'extending'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Change one thing about a value',
            text: 'Take what the grid draws and change one part. Here each number gets a % sign.',
            example: 'cell-slot',
            demo: {
                highlights: [{ target: 'cell:Contoso: CRM rollout/probability', label: 'Your % sign' }],
                steps: [
                    { say: 'The record holds a plain 45. Your slot draws it as 45 %.', do: 'show', target: 'cell:Fabrikam: Support renewal/probability', pause: 1800 },
                    { say: 'The renewal went well. Open the cell and type 60, no % needed.', do: 'doubleClick', target: 'cell:Fabrikam: Support renewal/probability', pause: 700 },
                    { say: 'The renewal went well. Open the cell and type 60, no % needed.', do: 'type', text: '60', pause: 400 },
                    { say: 'The renewal went well. Open the cell and type 60, no % needed.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'A slip on Northwind: 200. The grid still checks it, and marks the cell.', do: 'doubleClick', target: 'cell:Northwind: Data migration/probability', pause: 400 },
                    { say: 'A slip on Northwind: 200. The grid still checks it, and marks the cell.', do: 'type', text: '200', pause: 300 },
                    { say: 'A slip on Northwind: 200. The grid still checks it, and marks the cell.', do: 'press', text: 'Enter', pause: 2600 },
                ],
            },
            suggestions: ['Write a probability of 100 as Won', 'Write each close date as the number of days left'],
        },
        {
            title: 'A cell drawn your own way',
            text: 'Put any component of yours in a cell. Editing and checks stay as they are.',
            example: 'progress-cell',
            demo: {
                highlights: [{ target: 'cell:Mobile banking app/progress', label: 'Your own cell' }],
                steps: [
                    { say: 'Each meter takes its colour from the health of its project.', do: 'show', target: 'cell:Data warehouse/progress', pause: 1800 },
                    { say: 'The data warehouse is unblocked. Set it to On track.', do: 'doubleClick', target: 'cell:Data warehouse/health', pause: 800 },
                    { say: 'The data warehouse is unblocked. Set it to On track.', do: 'click', target: '.ms-ComboBox-option:nth-child(1)', pause: 1200 },
                    { say: 'The meter turned green. Now half of the work is done: type 50.', do: 'doubleClick', target: 'cell:Data warehouse/progress', pause: 600 },
                    { say: 'The meter turned green. Now half of the work is done: type 50.', do: 'type', text: '50', pause: 300 },
                    { say: 'The meter turned green. Now half of the work is done: type 50.', do: 'press', text: 'Enter', pause: 2400 },
                ],
            },
            suggestions: ['Draw the meter in grey for projects that are done', 'Show five wider segments instead of ten'],
        },
        {
            title: 'An editor of your own',
            text: 'Swap what opens in a cell. This one shows how busy each colleague is.',
            example: 'owner-editor',
            demo: {
                steps: [
                    { say: 'Contoso cannot sign in, and nobody is on it. Open the cell.', do: 'doubleClick', target: 'cell:Cannot sign in/assignee', pause: 1600 },
                    { say: 'Your list says who is busy. David has no tickets, so he takes it.', do: 'hover', target: '.ms-Dropdown-item:nth-child(4)', pause: 1600 },
                    { say: 'Your list says who is busy. David has no tickets, so he takes it.', do: 'click', target: '.ms-Dropdown-item:nth-child(4)', pause: 1200 },
                    { say: 'Assigned and saved, like any other cell.', do: 'show', target: 'cell:Cannot sign in/assignee', pause: 2200 },
                ],
            },
            suggestions: ['Put the least busy colleague first', 'Leave out colleagues with two tickets'],
        },
        {
            title: 'A column of your own',
            text: 'A column your data does not have, worked out from the ones it has.',
            example: 'days-left',
            demo: {
                highlights: [{ target: 'header:duein', label: 'Not in the data' }],
                steps: [
                    { say: 'Contoso is 3 days late, and your Due in column warns you.', do: 'show', target: 'cell:INV-2041/duein', pause: 1800 },
                    { say: 'They have just paid. Set the invoice to Paid.', do: 'doubleClick', target: 'cell:INV-2041/status', pause: 800 },
                    { say: 'They have just paid. Set the invoice to Paid.', do: 'click', target: '.ms-ComboBox-option:nth-child(3)', pause: 900 },
                    { say: 'Nothing left to chase, and the warning is gone.', do: 'show', target: 'cell:INV-2041/duein', pause: 2400 },
                ],
            },
            suggestions: ['Add a column with the amount including 21% tax', 'Say Draft instead of the days left for drafts'],
        },
        {
            title: 'Headers that do more',
            text: 'Tint headers, put an icon beside a name, and add your own commands to a column menu.',
            example: 'headers',
            demo: {
                highlights: [{ target: 'header:reorder', label: 'An icon of your own' }],
                steps: [
                    { say: 'Restocking day: which tech is running low? Open the Category menu.', do: 'click', target: 'header:category', pause: 1000 },
                    { say: 'The Show section is yours: one click per category. Pick Only tech.', do: 'click', target: 'text:Only tech', pause: 1200 },
                    { say: 'Now sort the tinted In stock column, fewest first.', do: 'click', target: 'header:stock', pause: 900 },
                    { say: 'Now sort the tinted In stock column, fewest first.', do: 'click', target: 'text:Sort smaller to larger', pause: 1200 },
                    { say: 'The USB-C charger is down to 21, under its reorder point of 25.', do: 'show', target: 'cell:USB-C charger/stock', pause: 2200 },
                ],
            },
            suggestions: ['Show the number of products beside the Product header', 'Add Show to the Unit price menu, for cheap and dear products'],
        },
    ],
}
