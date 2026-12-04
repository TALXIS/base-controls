import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Extend it',
    lead: 'Draw the records your own way, change any part through its slots, add your own commands.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, DatasetControlUiViewSwitcherComponents, IDatasetControl, useDataProviderEvents } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'extension-model', 'state-and-layout'],
    usedIn: ['Trip planner', 'Launch checklist'],
    sections: [
        {
            title: 'Records your own way',
            text: 'Any component can draw the records, and search, paging and the empty state still work.',
            example: 'cards',
            demo: {
                steps: [
                    { say: 'Search for Prague.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search for Prague.', do: 'type', text: 'Prague', pause: 300 },
                    { say: 'Search for Prague.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Two cards are left, still with paging around them.', do: 'show', target: 'text:Engineering, Prague', pause: 1800 },
                ],
            },
            suggestions: ['Show the department as a coloured tag on each card', 'Put the people with the most holiday left first'],
        },
        {
            title: 'Change a part by its slots',
            text: 'Call a slot\'s default with one prop changed: an icon, a hint, your own words.',
            example: 'slots',
            demo: {
                steps: [
                    { say: 'Search for something that is not there.', do: 'click', target: 'input[placeholder="Ticket or customer"]', pause: 300 },
                    { say: 'Search for something that is not there.', do: 'type', text: 'zzz', pause: 300 },
                    { say: 'Search for something that is not there.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'The empty state says it in your words.', do: 'show', target: 'text:No tickets match. Try a customer, such as Contoso.', pause: 2000 },
                ],
            },
            suggestions: ['Show the page number in bold', 'Give the view switcher a tooltip'],
        },
        {
            title: 'A command in the view menu',
            text: 'A hook adds commands of your own under the views.',
            example: 'view-command',
            demo: {
                steps: [
                    { say: 'Open the view menu.', do: 'click', target: 'text:All shops', pause: 800 },
                    { say: 'Pick Summarise this view.', do: 'click', target: 'text:Summarise this view', pause: 1200 },
                    { say: 'Your command counts the shops and seats.', do: 'show', target: 'text:All shops: 6 shops, 175 seats.', pause: 2000 },
                ],
            },
            suggestions: ['Add a command that copies the shop names', 'Count the shops that deliver instead'],
        },
    ],
}
