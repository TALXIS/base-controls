import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Extend it',
    lead: 'Every cell and header is drawn from parts you can reach. Hand a cell\'s default changed props, build a column the provider does not have from the grid\'s own cell parts, or let hooks colour cells, add commands and change the headers.',
    iconName: 'Puzzle',
    imports: "import { ClientSideGrid, Grid, IGrid, CellUiValueRendererComponents, useGridCell } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Change how a column draws its values',
            text: 'A column\'s `columnControl` slot is handed the cell\'s props and `defaultRender`, the grid\'s own drawing. Hand the props back changed and the cell keeps everything else: here the text slot inside the default adds a percent sign to each probability.',
            example: 'cell-slot',
            suggestions: ['Write the probability of won deals as Won', 'Write each close date as the number of days left'],
        },
        {
            title: 'A column the provider does not have',
            text: 'Build the cell from the grid\'s parts, `Grid.Cell.Root` down to `Grid.Cell.Control`, and draw its value with `Grid.Cell.Ui.ValueRenderer`: it looks and behaves like every other cell. Double-click a close date and change it: Days left follows.',
            example: 'days-left',
            suggestions: ['Show the weighted value, value times probability', 'Leave the column out for won and lost deals'],
        },
        {
            title: 'Colour cells and add commands',
            text: 'Hooks on the `cells` service decide each cell\'s colour and commands. Open deals past their close date turn red. Point at a deal in Negotiate: a trophy appears in its Stage cell. Click it to mark the deal as won, saved at once.',
            example: 'cell-hooks',
            suggestions: ['Colour deals worth over 40,000 green', 'Add Mark as lost next to Mark as won'],
        },
        {
            title: 'Headers that do more',
            text: 'Hooks on `columns.headers` tint a header, draw something beside its name and add a section to its menu. Value and Probability share a colour, and Probability has an icon whose words join its tooltip. Click Stage and pick Won deals under Show, then All deals.',
            example: 'headers',
            suggestions: ['Show the number of deals beside the Deal header', 'Add Show to the Account manager menu, one command per manager'],
        },
    ],
}
