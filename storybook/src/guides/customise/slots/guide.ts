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
                highlights: [{ target: 'text:Default', label: 'As it comes' }, { target: 'text:Your slot: icons only', label: 'Same commands, icons only' }],
            },
            suggestions: ['Keep Send invoice with its text and the rest as icons', 'Draw Delete in red'],
        },
        {
            title: 'Wrap the default',
            text: 'Put the default inside your own element: each progress keeps its number and gains a bar.',
            example: 'wrap',
            demo: {
                highlights: [{ target: 'cell:Loyalty app/progress', label: 'Your bar, the default number' }],
                steps: [
                    { say: 'Your bar sits beside the number the grid draws.', do: 'show', target: 'cell:Loyalty app/progress' },
                    { say: 'Set the progress to 90…', do: 'doubleClick', target: 'cell:Loyalty app/progress', pause: 400 },
                    { say: 'Set the progress to 90…', do: 'type', text: '90', pause: 300 },
                    { say: 'Set the progress to 90…', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The bar follows the value.', do: 'show', target: 'cell:Loyalty app/progress', pause: 2000 },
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
                    { say: 'The default paging on the left, yours on the right.', do: 'show', target: 'text:Your slots' },
                    { say: 'Press Next on yours: both move to page 2.', do: 'click', target: '[data-is-focusable][aria-label*="Next" i]', pause: 2000 },
                ],
            },
            suggestions: ['Draw previous and next with their text', 'Leave out the page number as well'],
        },
        {
            title: 'Draw it your own way',
            text: 'Replace a slot when the piece must look different: these views are tabs.',
            example: 'tabs',
            demo: {
                highlights: [{ target: '[role=tablist]', label: 'Views drawn as tabs' }],
                steps: [
                    { say: 'Each tab is one of the control\'s views.', do: 'show', target: '[role=tablist]' },
                    { say: 'Open Delayed.', do: 'click', target: 'text:Delayed', pause: 2000 },
                    { say: 'Open Delivered.', do: 'click', target: 'text:Delivered', pause: 2000 },
                ],
            },
            suggestions: ['Show how many shipments each tab holds', 'Draw the tabs as a row of buttons'],
        },
        {
            title: 'A slot with hooks',
            text: 'Return a component when a slot needs React hooks: each pin takes its store\'s colour.',
            example: 'pins',
            demo: {
                highlights: [{ target: '.leaflet-marker-icon', label: 'Pins in status colours' }],
                steps: [
                    { say: 'Green is open, orange fitting out, purple planned.', do: 'show', target: '.leaflet-marker-icon' },
                    { say: 'Pick the Open view: only the green pins stay.', do: 'click', target: 'text:All stores', pause: 800 },
                    { say: 'Pick the Open view: only the green pins stay.', do: 'click', target: 'text:Open', pause: 2200 },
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
                    { say: 'Weighted value is Value times Probability.', do: 'show', target: 'cell:Fabrikam/weighted' },
                    { say: 'Set Fabrikam\'s probability to 90…', do: 'doubleClick', target: 'cell:Fabrikam/probability', pause: 400 },
                    { say: 'Set Fabrikam\'s probability to 90…', do: 'type', text: '90', pause: 300 },
                    { say: 'Set Fabrikam\'s probability to 90…', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The weighted value follows.', do: 'show', target: 'cell:Fabrikam/weighted', pause: 2000 },
                ],
            },
            suggestions: ['Show the weighted value in red below 10,000', 'Add a command that sets the probability to 100'],
        },
    ],
}
