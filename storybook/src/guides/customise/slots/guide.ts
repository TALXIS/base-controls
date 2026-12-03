import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Slots',
    lead: 'Every piece a control draws goes through a slot in its `components` prop, and the library exports what each slot draws by default. Start from that default: call it with changed props, wrap it, leave it out, or replace it. For a piece the control does not have, such as a new cell, build it from the control\'s own parts so it keeps the control\'s look and behaviour.',
    iconName: 'Edit',
    imports: "import { Grid, RibbonUiCommandBarComponents, useGridCell } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'dataset-control', 'grid', 'map'],
    usedIn: ['Trip planner', 'Sales pipeline'],
    sections: [
        {
            title: 'Call the default with changed props',
            text: 'What a slot draws by default is exported beside it, such as `RibbonUiCommandBarComponents`. Call it with the props you were handed and change one: here the ribbon draws its commands as icons alone. Change a store\'s manager to see Save and Discard changes appear as icons too.',
            example: 'wrap',
            suggestions: ['Keep Refresh as an icon and show Save with its text', 'Add a tooltip that says how many stores are in the list'],
        },
        {
            title: 'Leave a piece out',
            text: 'A slot that returns `null` draws nothing. This pagination keeps its previous and next buttons, leaves out first and last, and drops the page count.',
            example: 'remove',
            suggestions: ['Draw the previous and next buttons with their text', 'Put the page number between two plain arrows'],
        },
        {
            title: 'Draw a piece your own way',
            text: 'A slot can draw something else entirely from the props it is handed. The view switcher hands its slot the views, the selected one and what each one does, and this one draws them as tabs.',
            example: 'tabs',
            suggestions: ['Show how many stores each tab holds', 'Draw the tabs as a row of buttons'],
        },
        {
            title: 'A slot that uses React hooks',
            text: 'A slot is called while the control draws, so it must not call React hooks itself. Return a component that does: here each pin reads its store with `useMapRecord` and draws the default `Map.Ui.MarkerPin` in the colour of the store\'s status.',
            example: 'pins',
            suggestions: ['Make the pins of open stores bigger', 'Put the number of seats in the middle of each pin'],
        },
        {
            title: 'Draw a cell\'s value and keep the cell',
            text: 'A grid column\'s `columnControl` slot is handed the cell\'s props and `defaultRender`, the grid\'s own drawing. This one draws Probability as a bar and hands its props back to `defaultRender` while the cell is edited, so the number can still be typed. Double-click a probability, change it and press Enter.',
            example: 'cells',
            suggestions: ['Colour the bar green above 70 and amber below 30', 'Draw the Value column in bold when it is over 40,000'],
        },
        {
            title: 'A new cell from the grid\'s parts',
            text: '`Grid.Cell` holds the parts every cell is built from: `Root`, `Theme`, `Container`, `Loading` and `Control`. Put your own content inside them and the new column keeps the row\'s colours, zebra stripes, selection and focus. Here Weighted value is Value times Probability; change either and it follows.',
            example: 'parts',
            suggestions: ['Add the cell\'s commands with Grid.Cell.Commands and a command that sets the probability to 100', 'Show the weighted value in red below 10,000'],
        },
    ],
}
