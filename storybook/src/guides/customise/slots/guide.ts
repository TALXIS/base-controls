import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Slots',
    lead: 'Every piece a control draws goes through a slot in its `components` prop, and the library exports what each slot draws by default. Start from that default, in this order: call it with changed props, wrap it in your own element, or leave it out. Replace it only when the piece must look like something else entirely. For a piece the control does not have, such as a new column, build it from the control\'s own parts so it keeps the control\'s look and behaviour.',
    iconName: 'Edit',
    imports: "import { Grid, RibbonUiCommandBarComponents, useGridCell } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'dataset-control', 'grid', 'map'],
    usedIn: ['Trip planner', 'Sales pipeline'],
    sections: [
        {
            title: 'Call the default with changed props',
            text: 'What a slot draws by default is exported beside it, such as `RibbonUiCommandBarComponents`. Call it with the props you were handed and change one: here the ribbon draws its commands as icons alone. Double-click a manager, change the name and press Enter: Save and Discard appear as icons too.',
            example: 'props',
            suggestions: ['Keep Refresh as an icon and show Save with its text', 'Mark Discard changes as destructive so it is drawn in red'],
        },
        {
            title: 'Wrap the default',
            text: 'Put the default inside your own element to add something beside it. A grid column\'s `columnControl` slot is handed the grid\'s own drawing as `defaultRender`: here each probability keeps its number and gets a bar in front of it. Double-click a probability, type another and press Enter: the bar follows.',
            example: 'wrap',
            suggestions: ['Show the bar only for deals in the Negotiate stage', 'Put a warning icon before probabilities under 30'],
        },
        {
            title: 'Leave a piece out',
            text: 'A slot that returns `null` draws nothing. This pagination keeps its previous and next buttons and leaves out first, last and the page count. Press Next and Previous.',
            example: 'remove',
            suggestions: ['Draw the previous and next buttons with their text', 'Leave out the page number field as well'],
        },
        {
            title: 'Draw a piece your own way',
            text: 'Replace a slot when the piece must look like something else entirely. The view switcher hands its slot the views, the selected one and what each one does, and this one draws them as tabs. Pick Open, then Coming soon.',
            example: 'tabs',
            suggestions: ['Show how many stores each tab holds', 'Draw the tabs as a row of buttons'],
        },
        {
            title: 'A slot that uses React hooks',
            text: 'A slot is called while the control draws, so it must not call React hooks itself. Return a component that does: here each pin reads its store with `useMapRecord` and draws the default `Map.Ui.MarkerPin` in the colour of the store\'s status. Pick the Open view to see only the green pins.',
            example: 'pins',
            suggestions: ['Make the pins of open stores bigger', 'Put the number of seats in the middle of each pin'],
        },
        {
            title: 'A new cell from the grid\'s parts',
            text: '`Grid.Cell` holds the parts every cell is built from: `Root`, `Theme`, `Container`, `Loading` and `Control`. Put your own content inside them, drawn with `Grid.Cell.Ui.ValueRenderer`, and the new column keeps the row\'s colours, zebra stripes, selection and focus. Here Weighted value is Value times Probability; change either and it follows.',
            example: 'parts',
            suggestions: ['Add the cell\'s commands with Grid.Cell.Commands and a command that sets the probability to 100', 'Show the weighted value in red below 10,000'],
        },
    ],
}
