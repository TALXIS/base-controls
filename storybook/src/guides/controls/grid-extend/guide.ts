import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Extend it',
    lead: 'Change how cells and headers draw, add columns of your own, and colour cells with hooks.',
    iconName: 'Puzzle',
    imports: "import { Grid, IGrid, useGridCell, useGridField } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Change how values draw',
            text: 'A column slot hands its default props back changed, and the cell keeps everything else.',
            example: 'cell-slot',
            demo: {
                highlights: [{ target: 'cell:Contoso: CRM rollout/probability', label: 'Your % sign' }],
                steps: [
                    { say: 'Your slot writes a % after every probability. Fabrikam\'s renewal went well: open it.', do: 'doubleClick', target: 'cell:Fabrikam: Support renewal/probability', pause: 500 },
                    { say: 'The editor still takes a plain number. Type 60.', do: 'type', text: '60', pause: 400 },
                    { say: 'The editor still takes a plain number. Type 60.', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The slot draws the new value with its % at once.', do: 'show', target: 'cell:Fabrikam: Support renewal/probability', pause: 1600 },
                    { say: 'A slip of the finger on Northwind: 200.', do: 'doubleClick', target: 'cell:Northwind: Data migration/probability', pause: 400 },
                    { say: 'A slip of the finger on Northwind: 200.', do: 'type', text: '200', pause: 300 },
                    { say: 'A slip of the finger on Northwind: 200.', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The cell kept its checks: over 100 is marked, % sign and all.', do: 'show', target: 'cell:Northwind: Data migration/probability', pause: 2200 },
                ],
            },
            suggestions: ['Write the probability of won deals as Won', 'Write each close date as the number of days left'],
        },
        {
            title: 'A column of your own',
            text: 'A column the provider does not have, built from the grid\'s cell parts, looks like every other.',
            example: 'days-left',
            demo: {
                steps: [
                    { say: 'Due in is your own column. It says Contoso\'s invoice is 3 days overdue.', do: 'show', target: 'cell:INV-2041/duein', pause: 1600 },
                    { say: 'Contoso has just paid. Set the invoice to Paid.', do: 'doubleClick', target: 'cell:INV-2041/status', pause: 400 },
                    { say: 'Contoso has just paid. Set the invoice to Paid.', do: 'type', text: 'Paid', pause: 500 },
                    { say: 'Contoso has just paid. Set the invoice to Paid.', do: 'press', text: 'Enter', pause: 500 },
                    { say: 'Your column follows: a paid invoice is due in nothing.', do: 'show', target: 'cell:INV-2041/duein', pause: 2200 },
                ],
            },
            suggestions: ['Show the amount after discount', 'Leave the column out for paid invoices'],
        },
        {
            title: 'A cell drawn your own way',
            text: 'Compose a column\'s cell from the grid\'s parts and draw its value yourself: editing, checks and commands stay the grid\'s.',
            example: 'progress-cell',
            demo: {
                highlights: [{ target: 'cell:Mobile banking app/progress', label: 'Your own cell' }],
                steps: [
                    { say: 'Your cell draws each progress as a meter in the colour of the project\'s health.', do: 'show', target: 'cell:Payroll migration/progress', pause: 1800 },
                    { say: 'A hook adds a command, and your cell draws it like any other. Add 10 % to the payroll migration.', do: 'click', target: '.ag-row[row-id="p2"] .ag-cell[col-id="progress"] button', pause: 1600 },
                    { say: 'The data warehouse is unblocked. Set its health to On track.', do: 'doubleClick', target: 'cell:Data warehouse/health', pause: 400 },
                    { say: 'The data warehouse is unblocked. Set its health to On track.', do: 'type', text: 'On track', pause: 500 },
                    { say: 'The data warehouse is unblocked. Set its health to On track.', do: 'press', text: 'Enter', pause: 500 },
                    { say: 'The meter turns green with it.', do: 'show', target: 'cell:Data warehouse/progress', pause: 1600 },
                    { say: 'Editing is the grid\'s own number input. Try 140.', do: 'doubleClick', target: 'cell:Data warehouse/progress', pause: 400 },
                    { say: 'Editing is the grid\'s own number input. Try 140.', do: 'type', text: '140', pause: 300 },
                    { say: 'Editing is the grid\'s own number input. Try 140.', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The meter stops at full, and the cell keeps the grid\'s check: over 100 is marked.', do: 'show', target: 'cell:Data warehouse/progress', pause: 2400 },
                ],
            },
            suggestions: ['Draw the meter in grey for projects due after March', 'Add a command that marks the project as done'],
        },
        {
            title: 'Colour cells and add commands',
            text: 'Hooks tint the cells that need attention and add commands to the ones that can act.',
            example: 'cell-hooks',
            demo: {
                highlights: [{ target: 'cell:SHP-10484/weight', label: 'Over 20 kg' }],
                steps: [
                    { say: 'A hook tints parcels over 20 kg, so the loaders bring a trolley.', do: 'show', target: 'cell:SHP-10484/weight', pause: 1400 },
                    { say: 'Berlin\'s parcel is weighed again: 24 kg.', do: 'doubleClick', target: 'cell:SHP-10482/weight', pause: 300 },
                    { say: 'Berlin\'s parcel is weighed again: 24 kg.', do: 'type', text: '24', pause: 300 },
                    { say: 'Berlin\'s parcel is weighed again: 24 kg.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The tint follows the value.', do: 'show', target: 'cell:SHP-10482/weight', pause: 1400 },
                    { say: 'Another hook puts a tick on parcels in transit. Berlin\'s has arrived.', do: 'click', target: '.ag-row[row-id="s1"] .ag-cell[col-id="status"] button', pause: 800 },
                    { say: 'Delivered and saved, and the tick has gone.', do: 'show', target: 'cell:SHP-10482/status', pause: 2000 },
                ],
            },
            suggestions: ['Colour delayed shipments red across the whole row', 'Add Mark as delayed next to Mark as delivered'],
        },
        {
            title: 'Headers that do more',
            text: 'Header hooks add a tint, an icon beside the name, and commands of your own to the menu.',
            example: 'headers',
            demo: {
                highlights: [{ target: 'header:reorder', label: 'An icon of your own' }],
                steps: [
                    { say: 'Restocking day: which tech is running low? Open the Category menu.', do: 'click', target: 'header:category', pause: 1000 },
                    { say: 'Your own Show section lists each category. Pick Only tech.', do: 'click', target: 'text:Only tech', pause: 1200 },
                    { say: 'Now sort the tinted In stock column, fewest first.', do: 'click', target: 'header:stock', pause: 900 },
                    { say: 'Now sort the tinted In stock column, fewest first.', do: 'click', target: 'text:Sort smaller to larger', pause: 1200 },
                    { say: 'The USB-C charger is down to 21, under its reorder point of 25.', do: 'show', target: 'cell:USB-C charger/stock', pause: 2200 },
                ],
            },
            suggestions: ['Show the number of products beside the Product header', 'Add Show to the Unit price menu, for cheap and dear products'],
        },
    ],
}
