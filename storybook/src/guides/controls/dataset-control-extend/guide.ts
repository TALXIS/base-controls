import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Extend it',
    lead: 'Draw the records your own way, put lists together and add commands of your own.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, useDataProviderEvents, useDatasetControl } from '@talxis/frontend'",
    knowledge: ['dataset-control', 'views', 'extending', 'state'],
    usedIn: ['Support desk', 'New starters', 'Service visits'],
    sections: [
        {
            title: 'Cards, a list, or both',
            text: 'Any component can draw the records, and each view can choose its own.',
            example: 'cards',
            demo: {
                steps: [
                    { say: 'Who can you ask in London today? Search the people.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Who can you ask in London today? Search the people.', do: 'type', text: 'London', pause: 200 },
                    { say: 'Who can you ask in London today? Search the people.', do: 'press', text: 'Enter', pause: 1400 },
                    { say: 'Four people, and Farid and Ines are in the office.', do: 'show', target: 'text:In the office', pause: 2200 },
                    { say: 'To compare everybody, open the list view.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: 'To compare everybody, open the list view.', do: 'click', target: 'text:As a list', pause: 1200 },
                    { say: 'The same records, now in a grid.', do: 'show', target: 'header:today', pause: 2000 },
                ],
            },
            suggestions: ['Add a view that shows only the people in the office', 'Show the phone number on each card'],
        },
        {
            title: 'One list opens another',
            text: 'Put a list inside a list: pick a customer, and the orders beside it are theirs.',
            example: 'two-lists',
            demo: {
                steps: [
                    { say: 'Northwind calls about its orders. Pick it.', do: 'click', target: 'cell:Northwind/name', pause: 1600 },
                    { say: 'Its orders load beside it, with a search and paging of their own.', do: 'show', target: 'text:Orders from Northwind', pause: 1800 },
                    { say: 'They ask about the desk lamps.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'They ask about the desk lamps.', do: 'type', text: 'Desk', pause: 200 },
                    { say: 'They ask about the desk lamps.', do: 'press', text: 'Enter', pause: 1800 },
                ],
            },
            suggestions: ['Show the total of the orders under the list', 'Show how many open orders each customer has'],
        },
        {
            title: 'Fits a phone',
            text: 'When the header runs out of room its parts turn into icons, your own buttons too.',
            example: 'narrow',
            demo: {
                highlights: [{ target: 'button[aria-label="Export"]', label: 'Your button' }],
                steps: [
                    { say: 'At phone width the header is all icons. Tap the magnifier.', do: 'click', target: 'button[aria-label="Search records..."]', pause: 900 },
                    { say: 'The search box takes the whole row while you type.', do: 'type', text: 'Contoso', pause: 200 },
                    { say: 'The search box takes the whole row while you type.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Now open the same list on a wide screen.', do: 'click', target: 'text:Full width', pause: 1200 },
                    { say: 'Every part has its label, your Export too.', do: 'show', target: 'text:Export', pause: 2000 },
                ],
            },
            suggestions: ['Leave Edit columns out on narrow screens', 'Add a Print button beside Export'],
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
