import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Dataset control',
    lead: 'The frame around a list: it loads records and adds views, search, paging and commands.',
    iconName: 'Table',
    imports: "import { Grid, DatasetControl } from '@talxis/frontend'",
    knowledge: ['dataset-control', 'data', 'state', 'grid'],
    usedIn: ['Support desk', 'Store openings', 'Service visits', 'Sales pipeline'],
    sections: [
        {
            title: 'A whole list page',
            text: 'Views, commands, search, your own total and paging: place the parts you want around a list.',
            example: 'list-page',
            demo: {
                highlights: [{ target: 'text:0 selected', label: 'Your own part' }],
                steps: [
                    { say: 'Which requests are waiting to buy from Contoso?', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Which requests are waiting to buy from Contoso?', do: 'type', text: 'Contoso', pause: 200 },
                    { say: 'Which requests are waiting to buy from Contoso?', do: 'press', text: 'Enter', pause: 1400 },
                    { say: 'Three. Pick them all: together they cost $3,230.', do: 'click', target: 'header:__checkbox__virtual', pause: 1000 },
                    { say: 'Three. Pick them all: together they cost $3,230.', do: 'show', target: 'text:3 selected', pause: 1600 },
                    { say: 'That fits the budget. Approve them in one go.', do: 'click', target: 'text:Approve', pause: 2000 },
                    { say: 'They have left this view. Look in the approved ones.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: 'They have left this view. Look in the approved ones.', do: 'click', target: '[role=menuitem][aria-posinset="2"]', pause: 1600 },
                    { say: 'There they are, beside the camera approved before.', do: 'show', target: 'cell:Two monitors/status', pause: 2200 },
                ],
            },
            suggestions: ['Ask for a reason before a request is rejected', 'Refuse to approve more than $5,000 at once'],
        },
        {
            title: 'Open a record beside the list',
            text: 'A click on a name opens its form in a panel, and the row follows what is typed.',
            example: 'open-record',
            demo: {
                steps: [
                    { say: 'Northwind sent its new prices. Open it.', do: 'click', target: 'text:Northwind', pause: 1500 },
                    { say: 'It has a new contact as well.', do: 'click', target: '.ms-Panel input[value="Lena Fischer"]', pause: 300 },
                    { say: 'It has a new contact as well.', do: 'type', text: 'Paul Wagner', pause: 500 },
                    { say: 'Leave the field: the row behind has the new name already.', do: 'click', target: '.ms-Panel input[value^="+49"]', pause: 1000 },
                    { say: 'Leave the field: the row behind has the new name already.', do: 'show', target: 'cell:Northwind/contact', pause: 1800 },
                    { say: 'Save, and the panel closes.', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'Closing the panel without saving would have put Lena back.', do: 'show', target: 'cell:Northwind/contact', pause: 2000 },
                ],
            },
            suggestions: ['Ask before throwing away unsaved changes', 'Add a New button that opens an empty form'],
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
