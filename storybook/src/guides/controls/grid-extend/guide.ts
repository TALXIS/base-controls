import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Extend it',
    lead: 'Change how cells and headers draw, add columns of your own, and colour cells with hooks.',
    iconName: 'Puzzle',
    imports: "import { ClientSideGrid, Grid, IGrid, CellUiValueRendererComponents, useGridCell } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Change how values draw',
            text: 'A column slot hands its default props back changed, and the cell keeps everything else.',
            example: 'cell-slot',
            demo: {
                highlights: [{ target: 'cell:Contoso: CRM/probability', label: 'A percent sign from the slot' }],
                steps: [
                    { say: 'Each probability ends in a percent sign.', do: 'show', target: 'cell:Contoso: CRM/probability', pause: 1500 },
                    { say: 'The rest is the default cell: alignment and font.', do: 'show', target: 'cell:Litware/probability', pause: 1500 },
                    { say: 'The column sorts and edits as before.', do: 'show', target: 'header:probability', pause: 1500 },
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
                    { say: 'Contoso has paid INV-2041.', do: 'doubleClick', target: 'cell:INV-2041/status', pause: 400 },
                    { say: 'Set it to Paid.', do: 'type', text: 'Paid', pause: 500 },
                    { say: 'Set it to Paid.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Due in follows: a paid invoice is due in nothing.', do: 'show', target: 'cell:INV-2041/duein', pause: 2000 },
                ],
            },
            suggestions: ['Show the amount after discount', 'Leave the column out for paid invoices'],
        },
        {
            title: 'Colour cells and add commands',
            text: 'Hooks tint the cells that need attention and add commands to the ones that can act.',
            example: 'cell-hooks',
            demo: {
                highlights: [{ target: 'cell:SHP-10484/weight', label: 'Over 20 kg' }],
                steps: [
                    { say: 'Point at a shipment in transit.', do: 'hover', target: 'cell:SHP-10482/status', pause: 800 },
                    { say: 'Click the tick to mark it delivered.', do: 'click', target: '.ag-row[row-id="s1"] .ag-cell[col-id="status"] button', pause: 1500 },
                    { say: 'It is saved at once.', do: 'show', target: 'cell:SHP-10482/status', pause: 1800 },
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
                    { say: 'Open the Category menu.', do: 'click', target: 'header:category', pause: 800 },
                    { say: 'Show adds a command for each category.', do: 'click', target: 'text:Tech', pause: 1500 },
                    { say: 'Only the tech products are left.', do: 'show', target: 'header:category', pause: 1000 },
                    { say: 'Bring every category back.', do: 'click', target: 'header:category', pause: 600 },
                    { say: 'Bring every category back.', do: 'click', target: 'text:Every category', pause: 1500 },
                ],
            },
            suggestions: ['Show the number of products beside the Product header', 'Add Show to the Unit price menu, for cheap and dear products'],
        },
    ],
}
