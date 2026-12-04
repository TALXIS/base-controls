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
            suggestions: ['Add a column for the ticket number', 'Sort the tickets by the date they were opened, oldest first'],
        },
        {
            title: 'Parts around the records',
            text: 'Put search, commands, messages and your own parts in the header and footer.',
            example: 'layout',
            demo: {
                highlights: [{ target: 'text:of 6 selected', label: 'Your own part' }],
                steps: [
                    { say: 'Plan a Sunday coffee tour. Two shops are picked already.', do: 'show', target: 'text:2 of 6 selected', pause: 1200 },
                    { say: 'Add Harbour Front: your count in the footer follows.', do: 'click', target: 'cell:Harbour Front/__checkbox__virtual', pause: 1300 },
                    { say: 'And the airport shop: four stops for Sunday.', do: 'click', target: 'cell:Airport Gate B/__checkbox__virtual', pause: 1300 },
                    { say: 'Dismiss the note: the list moves up to fill its place.', do: 'click', target: '.ms-MessageBar-dismissal', pause: 1500 },
                ],
            },
            suggestions: ['Show how many of the selected shops open on Sunday', 'Make the message a warning'],
        },
        {
            title: 'Pick up where you left off',
            text: 'With a state key the list keeps its search, sorting, page and selection when it reopens.',
            example: 'state',
            demo: {
                steps: [
                    { say: 'Who has the most holiday left? Sort by it, most first.', do: 'click', target: 'header:holiday', pause: 600 },
                    { say: 'Who has the most holiday left? Sort by it, most first.', do: 'click', target: 'text:Sort larger to smaller', pause: 1000 },
                    { say: 'Go on to page 2.', do: 'click', target: 'button[aria-label="Next"]', pause: 1200 },
                    { say: 'Close the list, as if you went to another page.', do: 'click', target: 'text:Close the list', pause: 1000 },
                    { say: 'Come back.', do: 'click', target: 'text:Open the list', pause: 1200 },
                    { say: 'Same order, same page: nothing to set up again.', do: 'show', target: 'header:holiday', pause: 2200 },
                ],
            },
            suggestions: ['Keep the state in localStorage so it survives a page reload', "Keep the grid's scroll position too"],
        },
        {
            title: 'When the list cannot load',
            text: 'A failed load shows the error in place of the list, with Details and Try again.',
            example: 'load-fails',
            demo: {
                steps: [
                    { say: 'Monday, 9:00: the invoice service is down, and the list says so.', do: 'show', target: 'text:The invoice service did not answer.', pause: 1800 },
                    { say: 'The service comes back up.', do: 'click', target: '.ms-Toggle-background', pause: 800 },
                    { say: 'Try again: the invoices load in place of the error.', do: 'click', target: 'text:Try again', pause: 1500 },
                    { say: 'Try again: the invoices load in place of the error.', do: 'show', target: 'cell:INV-2046/amount', pause: 1500 },
                ],
            },
            suggestions: ['Try once more by itself before showing the error', 'Say the service is down for maintenance until 6 pm'],
        },
    ],
}
