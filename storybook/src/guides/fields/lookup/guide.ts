import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Lookup',
    lead: 'A search box that picks records from your other tables, one or many.',
    iconName: 'Search',
    imports: "import { Lookup } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app'],
    sections: [
        {
            title: 'Search and pick',
            text: 'The user types, your `onSearch` finds the records, and you get the one they pick.',
            example: 'basics',
            suggestions: ['Only find customers whose name starts with what the user typed', 'Show at most three results'],
            demo: {
                steps: [
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1200 },
                    { say: 'Click the field: these are the customers your search finds.', do: 'click', target: '.ms-BasePicker-input', pause: 1800 },
                    { say: 'Pick Northwind Traders.', do: 'click', target: 'text:Northwind Traders', pause: 200 },
                    { say: 'The city and the payment terms follow the new customer.', do: 'click', target: '[data-id="cell-ships-to"]', pause: 2000 },
                ],
            },
        },
        {
            title: 'Several tables at once',
            text: 'One field can search companies and people, and the user narrows it to one table.',
            example: 'tables',
            suggestions: ['Add a Lead table'],
            demo: {
                steps: [
                    { say: 'It was not the airline but a passenger who complained. Remove it.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'It was not the airline but a passenger who complained. Remove it.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1000 },
                    { say: 'Click the field: companies and people together.', do: 'click', target: '.ms-BasePicker-input', pause: 2000 },
                    { say: 'Narrow it to people.', do: 'click', target: '.ms-Callout .ms-Link:last-child', pause: 1500 },
                    { say: 'Pick Lidia Holloway: the customer is a person now.', do: 'click', target: 'text:Lidia Holloway', pause: 2400 },
                ],
            },
        },
        {
            title: 'Many records',
            text: 'Let the user pick any number of records; each one shows as a pill of its own.',
            example: 'multiple',
            suggestions: ['Allow at most six attendees', 'Say how many seats stay free'],
            demo: {
                steps: [
                    { say: 'Sofia wants to come to the review as well. Type sof, and only she is left.', do: 'click', target: '[data-id="cell-attendees"] .ms-BasePicker-input', pause: 300 },
                    { say: 'Sofia wants to come to the review as well. Type sof, and only she is left.', do: 'type', text: 'sof', pause: 1000 },
                    { say: 'Sofia wants to come to the review as well. Type sof, and only she is left.', do: 'click', target: 'text:Sofia Rossi', pause: 900 },
                    { say: 'So does Omar: that makes five, and the room follows.', do: 'click', target: '[data-id="cell-attendees"] .ms-BasePicker-input', pause: 300 },
                    { say: 'So does Omar: that makes five, and the room follows.', do: 'type', text: 'oma', pause: 1000 },
                    { say: 'So does Omar: that makes five, and the room follows.', do: 'click', target: 'text:Omar Haddad', pause: 2200 },
                    { say: 'Ravi is on leave. Remove his pill: four again, and room 2 will do.', do: 'click', target: '.TALXIS__input-buttons__root:has(button[title="Ravi Patel"]) [data-icon-name="Cancel"]', pause: 2800 },
                ],
            },
        },
        {
            title: 'Create and open records',
            text: 'A click on a pill, or New record, opens your own form; the field picks what it saves.',
            example: 'navigation',
            suggestions: ['Ask for the supplier\'s category as well'],
            demo: {
                steps: [
                    { say: 'Who was Litware Paper again? Click it, and your own form opens.', do: 'hover', target: 'text:Litware Paper', pause: 300 },
                    { say: 'Who was Litware Paper again? Click it, and your own form opens.', do: 'click', target: 'text:Litware Paper', pause: 1800 },
                    { say: 'Close it.', do: 'click', target: 'text:Close', pause: 600 },
                    { say: 'A supplier is missing. Click the field: New record sits above the results.', do: 'click', target: '.ms-BasePicker-input', pause: 1500 },
                    { say: 'A supplier is missing. Click the field: New record sits above the results.', do: 'click', target: 'text:New record', pause: 1000 },
                    { say: 'Your form asks only for a name. Type Proseware.', do: 'type', text: 'Proseware', pause: 600 },
                    { say: 'Save: Proseware is on the list and already invited.', do: 'click', target: 'text:Save', pause: 2200 },
                ],
            },
        },
        {
            title: 'Change what it draws',
            text: 'Add icons, details and colour to the results and the pill the lookup draws.',
            example: 'customise',
            suggestions: ['Use a light green pill instead', 'Show the price only, without the code'],
            demo: {
                steps: [
                    { say: 'Remove the headset to see the catalogue.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Remove the headset to see the catalogue.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1000 },
                    { say: 'Each product has an icon, a code and a price.', do: 'click', target: '.ms-BasePicker-input', pause: 2200 },
                    { say: 'Pick the webcam: the pill keeps its icon, and the price follows.', do: 'click', target: 'text:Webcam HD', pause: 2200 },
                ],
            },
        },
    ],
}
