import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Dataset control',
    lead: 'The frame around a list: it loads records and adds views, search, paging and commands.',
    iconName: 'Table',
    imports: "import { DatasetControl, ClientSideGrid } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout', 'grid'],
    usedIn: ['Store openings', 'Sales pipeline', 'Trip planner', 'Launch checklist'],
    sections: [
        {
            title: 'A list of your records',
            text: 'Give it a data provider and something to draw the records, such as a grid.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'cell:Cannot sign in/status', label: 'Records from the provider' }],
            },
            suggestions: ['Add a column for the ticket number', 'Sort the tickets by the date they were opened, oldest first'],
        },
        {
            title: 'Parts around the records',
            text: 'Put search, commands, messages and your own parts in the header and footer.',
            example: 'layout',
            demo: {
                highlights: [
                    { target: 'text:Opening hours come from the tills every night.', label: 'A message' },
                    { target: 'text:2 of 6 selected', label: 'Your own part' },
                ],
                steps: [
                    { say: 'Tick the Harbour Front.', do: 'click', target: 'cell:Harbour Front/__checkbox__virtual', pause: 800 },
                    { say: 'Your count in the footer follows.', do: 'show', target: 'text:3 of 6 selected', pause: 1200 },
                    { say: 'Search the shops.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search the shops.', do: 'type', text: 'Brno', pause: 300 },
                    { say: 'Search the shops.', do: 'press', text: 'Enter', pause: 1500 },
                ],
            },
            suggestions: ['Show how many of the selected shops open on Sunday', 'Make the message a warning'],
        },
        {
            title: 'Pick up where you left off',
            text: 'With a state key the list keeps its search, sorting, page and selection when it reopens.',
            example: 'state',
            demo: {
                highlights: [{ target: 'text:Close the list', label: 'Close it, then reopen' }],
                steps: [
                    { say: 'Search for Prague.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search for Prague.', do: 'type', text: 'Prague', pause: 300 },
                    { say: 'Search for Prague.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Close the list.', do: 'click', target: 'text:Close the list', pause: 1000 },
                    { say: 'Open it again.', do: 'click', target: 'text:Open the list', pause: 1500 },
                    { say: 'The search is still there.', do: 'show', target: 'input[placeholder^="Search"]', pause: 1800 },
                ],
            },
            suggestions: ['Keep the state in localStorage so it survives a page reload', "Keep the grid's scroll position too"],
        },
        {
            title: 'When the list cannot load',
            text: 'A failed load shows the error in place of the list, with Details and Try again.',
            example: 'load-fails',
            demo: {
                highlights: [{ target: 'text:The invoice service did not answer.', label: 'The error you threw' }],
                steps: [
                    { say: 'Bring the invoice service back up.', do: 'click', target: '.ms-Toggle-background', pause: 800 },
                    { say: 'Try again.', do: 'click', target: 'text:Try again', pause: 1800 },
                    { say: 'The invoices load.', do: 'show', target: 'cell:INV-2041/amount', pause: 1500 },
                ],
            },
            suggestions: ['Try once more by itself before showing the error', 'Say the service is down for maintenance until 6 pm'],
        },
    ],
}
