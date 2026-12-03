import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Slots',
    lead: 'A slot is one piece a control draws that you can draw yourself: a button bar, a page button, a map pin, a cell. Every control and part takes a `components` prop. Each slot in it is a function named `onRender…` that is handed everything the piece needs and returns what to draw, so you change how a piece looks and the control keeps doing the rest.',
    iconName: 'Edit',
    imports: "import { DatasetControl, RibbonUiCommandBarComponents } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'dataset-control', 'grid', 'map'],
    usedIn: ['Trip planner', 'Sales pipeline'],
    sections: [
        {
            title: 'Change a piece and keep the rest',
            text: 'The library exports what each slot draws by default, such as `RibbonUiCommandBarComponents`. Call it with changed props to keep the piece and change one thing: here the ribbon draws its commands as icons alone. Change a store\'s manager to see Save and Discard changes appear as icons too.',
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
            text: 'A slot is called while the control draws, so it must not call React hooks itself. Return a component that does: here each pin reads its store with `useMapRecord` and takes the colour of the store\'s status.',
            example: 'pins',
            suggestions: ['Make the pins of open stores bigger', 'Put the number of seats in the middle of each pin'],
        },
        {
            title: 'Cells of your own',
            text: 'A grid column takes slots for its cells. This one draws Probability as a bar, and hands the default back its props while the cell is being edited, so the number can still be typed. Double-click a probability, change it and press Enter.',
            example: 'cells',
            suggestions: ['Colour the bar green above 70 and amber below 30', 'Draw the Value column in bold when it is over 40,000'],
        },
    ],
}
