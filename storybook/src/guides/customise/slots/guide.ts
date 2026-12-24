import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Slots',
    lead: 'Every piece a control draws is a slot you can tweak, wrap, leave out or replace.',
    iconName: 'Edit',
    imports: "import { DatasetControl, Field, Grid, Ribbon, useGridField } from '@talxis/frontend'",
    knowledge: ['extending', 'dataset-control', 'grid', 'grid-customize', 'map'],
    usedIn: ['Service visits', 'Sales pipeline'],
    sections: [
        {
            title: 'One list, before and after',
            text: 'Five small slots turn the default list into yours: `slots.tsx` holds them all.',
            example: 'before-after',
            demo: {
                steps: [
                    { say: 'This is the list out of the box: a view menu, plain names, plain numbers.', do: 'click', target: '[role=switch]', pause: 3000 },
                    { say: 'Now with your slots: tabs, badges, bars and icons, on the same data.', do: 'click', target: '[role=switch]', pause: 3000 },
                    { say: 'It is still the same control. Your tabs switch its views…', do: 'click', target: 'text:Won', pause: 2200 },
                    { say: '…and back to all deals.', do: 'click', target: 'text:All deals', pause: 1800 },
                    { say: 'First and last page are left out. Next still works.', do: 'click', target: '[aria-label="Next"]', pause: 2400 },
                ],
            },
            suggestions: ['Show how many deals each tab holds', 'Draw the bar in red under 30%', 'Bring the page buttons back, with their text'],
        },
        {
            title: 'An empty list that helps',
            text: 'When a search finds nothing, your slot names what was searched and says what to try.',
            example: 'empty',
            demo: {
                steps: [
                    { say: 'You have a pumpkin in the kitchen. Any recipe for it?', do: 'click', target: 'input', pause: 200 },
                    { say: 'You have a pumpkin in the kitchen. Any recipe for it?', do: 'type', text: 'pumpkin', pause: 300 },
                    { say: 'You have a pumpkin in the kitchen. Any recipe for it?', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'None, but your own message knows the search and says what to do.', do: 'show', target: 'text:Try an ingredient', pause: 2200 },
                    { say: 'Lemon, then: two recipes.', do: 'click', target: 'input', pause: 200 },
                    { say: 'Lemon, then: two recipes.', do: 'type', text: 'lemon', pause: 300 },
                    { say: 'Lemon, then: two recipes.', do: 'press', text: 'Enter', pause: 2400 },
                ],
            },
            suggestions: ['Say how many recipes there are to search in', 'Show another icon when the search is empty'],
        },
        {
            title: 'A pin that knows its record',
            text: 'A slot can be a component that reads its record: each pin takes its store\'s colour.',
            example: 'pins',
            demo: {
                steps: [
                    { say: 'Green is open, orange is fitting out, purple is planned. Click Lyon.', do: 'click', target: '.leaflet-marker-pane > :nth-child(1)', pause: 2000 },
                    { say: 'Show only the stores still to come.', do: 'click', target: 'text:All stores', pause: 700 },
                    { say: 'Show only the stores still to come.', do: 'click', target: 'text:Coming soon', pause: 1200 },
                    { say: 'No green pin is left: each colour comes from the store\'s own status.', do: 'show', target: '.leaflet-marker-pane > :nth-child(1)', pause: 2600 },
                ],
            },
            suggestions: ['Make the pins of open stores bigger', 'Put the number of seats in the middle of each pin'],
        },
        {
            title: 'A column your data does not have',
            text: 'Build a new cell from the grid\'s own parts, and it looks like all the others.',
            example: 'parts',
            demo: {
                highlights: [{ target: 'header:weighted', label: 'Your new column' }],
                steps: [
                    { say: 'What is Fabrikam\'s deal worth today? $12,500 at 45% makes $5,625.', do: 'show', target: 'cell:Fabrikam/weighted', pause: 2000 },
                    { say: 'They like the offer: raise the probability to 90…', do: 'doubleClick', target: 'cell:Fabrikam/probability', pause: 400 },
                    { say: 'They like the offer: raise the probability to 90…', do: 'type', text: '90', pause: 300 },
                    { say: '…and your column follows at once.', do: 'press', text: 'Enter', pause: 300 },
                    { say: '…and your column follows at once.', do: 'show', target: 'cell:Fabrikam/weighted', pause: 2600 },
                ],
            },
            suggestions: ['Show the weighted value in red below 10,000', 'Add a command that sets the probability to 100'],
        },
    ],
}
