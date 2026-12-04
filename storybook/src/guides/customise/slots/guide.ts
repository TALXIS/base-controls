import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Slots',
    lead: 'Every piece a control draws is a slot you can tweak, wrap, leave out or replace.',
    iconName: 'Edit',
    imports: "import { Grid, RibbonUiCommandBarComponents, useGridCell } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'dataset-control', 'grid', 'map'],
    usedIn: ['Trip planner', 'Sales pipeline'],
    sections: [
        {
            title: 'Change one prop',
            text: 'Call the default with one prop changed: this ribbon draws its commands as icons.',
            example: 'props',
            demo: {
                steps: [
                    { say: 'Same four commands, drawn as icons by your slot.', do: 'show', target: '[aria-label="Download"]', pause: 1600 },
                    { say: 'Open the Download icon: its menu is the default one.', do: 'click', target: '[aria-label="Download"]', pause: 1200 },
                    { say: 'Pick As CSV: the command runs as it does on the full ribbon.', do: 'click', target: 'text:As CSV', pause: 600 },
                    { say: 'Pick As CSV: the command runs as it does on the full ribbon.', do: 'press', text: 'Escape', pause: 1800 },
                ],
            },
            suggestions: ['Keep Send invoice with its text and the rest as icons', 'Draw Delete in red'],
        },
        {
            title: 'Wrap the default',
            text: 'Put the default inside your own element: each progress keeps its number and gains a bar.',
            example: 'wrap',
            demo: {
                steps: [
                    { say: 'Set the progress to 90…', do: 'doubleClick', target: 'cell:Loyalty app/progress', pause: 400 },
                    { say: 'Set the progress to 90…', do: 'type', text: '90', pause: 300 },
                    { say: 'The bar follows the value.', do: 'press', text: 'Enter', pause: 2600 },
                ],
            },
            suggestions: ['Turn the bar red for projects under 20%', 'Show the bar only for projects due this year'],
        },
        {
            title: 'Leave a piece out',
            text: 'A slot that returns nothing draws nothing: this paging keeps only previous and next.',
            example: 'remove',
            demo: {
                highlights: [{ target: 'text:Your slots', label: 'No first, last or count' }],
                steps: [
                    { say: 'Both pagings drive the same grid; yours only steps back and forth.', do: 'show', target: '[class*=datasetControlFooterEnd] [aria-label="Next"]', pause: 1600 },
                    { say: 'Press Next on yours: both move to page 2.', do: 'click', target: '[class*=datasetControlFooterEnd] [aria-label="Next"]', pause: 2000 },
                    { say: 'Previous on the default brings both back.', do: 'click', target: '[class*=datasetControlFooterStart] [aria-label="Previous"]', pause: 2200 },
                ],
            },
            suggestions: ['Draw previous and next with their text', 'Leave out the page number as well'],
        },
        {
            title: 'Draw it your own way',
            text: 'Replace a slot when the piece must look different: these views are tabs.',
            example: 'tabs',
            demo: {
                steps: [
                    { say: 'Open Running late: the grid shows only late shipments.', do: 'click', target: 'text:Running late', pause: 2400 },
                    { say: 'Open Arrived: each tab is one of the control\'s views.', do: 'click', target: 'text:Arrived', pause: 2400 },
                ],
            },
            suggestions: ['Show how many shipments each tab holds', 'Draw the tabs as a row of buttons'],
        },
        {
            title: 'A slot with hooks',
            text: 'Return a component when a slot needs React hooks: each pin takes its store\'s colour.',
            example: 'pins',
            demo: {
                steps: [
                    { say: 'Your pin reads its store\'s status: green is open. Click Lyon.', do: 'click', target: '.leaflet-marker-pane > :nth-child(1)', pause: 2000 },
                    { say: 'Show only the stores still to come.', do: 'click', target: 'text:All stores', pause: 700 },
                    { say: 'Show only the stores still to come.', do: 'click', target: 'text:Coming soon', pause: 1200 },
                    { say: 'Orange is fitting out, purple is planned: each pin from its own record.', do: 'show', target: '.leaflet-marker-pane > :nth-child(1)', pause: 2600 },
                ],
            },
            suggestions: ['Make the pins of open stores bigger', 'Put the number of seats in the middle of each pin'],
        },
        {
            title: 'A new cell from parts',
            text: 'Build a new column from the grid\'s cell parts, and it keeps the grid\'s look.',
            example: 'parts',
            demo: {
                highlights: [{ target: 'header:weighted', label: 'Your new column' }],
                steps: [
                    { say: 'Set Fabrikam\'s probability to 90…', do: 'doubleClick', target: 'cell:Fabrikam/probability', pause: 400 },
                    { say: 'Set Fabrikam\'s probability to 90…', do: 'type', text: '90', pause: 300 },
                    { say: 'Weighted value, Value times Probability, follows.', do: 'press', text: 'Enter', pause: 2600 },
                ],
            },
            suggestions: ['Show the weighted value in red below 10,000', 'Add a command that sets the probability to 100'],
        },
    ],
}
