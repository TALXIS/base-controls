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
                    { say: 'Nine people as cards, six a page. The pager under them still works.', do: 'click', target: 'button[aria-label="Next"]', pause: 1400 },
                    { say: 'Who works in London? Search the cards.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Who works in London? Search the cards.', do: 'type', text: 'London', pause: 200 },
                    { say: 'Who works in London? Search the cards.', do: 'press', text: 'Enter', pause: 1400 },
                    { say: 'Two in London, on one page. And in Tokyo?', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Two in London, on one page. And in Tokyo?', do: 'type', text: 'Tokyo', pause: 200 },
                    { say: 'Two in London, on one page. And in Tokyo?', do: 'press', text: 'Enter', pause: 1000 },
                    { say: 'No one: the empty state takes the place of your cards.', do: 'show', target: 'text:No records found', pause: 2000 },
                ],
            },
            suggestions: ['Show the department as a coloured tag on each card', 'Put the people with the most holiday left first'],
        },
        {
            title: 'Change a part by its slots',
            text: 'Call a slot\'s default with one prop changed: an icon, a hint, your own words.',
            example: 'slots',
            demo: {
                highlights: [{ target: '[data-icon-name="Headset"]', label: 'Your icon' }],
                steps: [
                    { say: 'A call from Wingtip Toys. Do they have an open ticket?', do: 'click', target: 'input[placeholder="Ticket or customer"]', pause: 200 },
                    { say: 'A call from Wingtip Toys. Do they have an open ticket?', do: 'type', text: 'Wingtip', pause: 200 },
                    { say: 'A call from Wingtip Toys. Do they have an open ticket?', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'None, and the empty state says so in your words.', do: 'show', target: 'text:No tickets match. Try a customer, such as Contoso.', pause: 2000 },
                    { say: 'They meant Tailspin Toys.', do: 'click', target: 'input[placeholder="Ticket or customer"]', pause: 200 },
                    { say: 'They meant Tailspin Toys.', do: 'type', text: 'Tailspin', pause: 200 },
                    { say: 'They meant Tailspin Toys.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'One open ticket: their app crashes on start.', do: 'show', target: 'row:Mobile app crashes on start', pause: 2000 },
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
                    { say: 'How many guests can the shops seat on a Sunday? Switch to that view.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 600 },
                    { say: 'How many guests can the shops seat on a Sunday? Switch to that view.', do: 'click', target: '[role=menu] ul ul [role=menuitem][aria-posinset="2"]', pause: 1200 },
                    { say: 'Your command sits under the views.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 900 },
                    { say: 'Your command sits under the views.', do: 'click', target: 'text:Summarise this view', pause: 900 },
                    { say: 'It reads the records the view loaded: four shops, 143 seats.', do: 'show', target: 'text:Open on Sunday: 4 shops, 143 seats.', pause: 2200 },
                ],
            },
            suggestions: ['Add a command that copies the shop names', 'Count the shops that deliver instead'],
        },
    ],
}
