import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Lookup',
    lead: 'A search box that picks records from your other tables, one or many.',
    iconName: 'Search',
    imports: "import { Lookup } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    sections: [
        {
            title: 'Search and pick',
            text: 'The user types, `onSearch` returns the matching records, and you get the one they pick.',
            example: 'basics',
            suggestions: ['Only find customers whose name starts with what the user typed', 'Show at most three results'],
            demo: {
                steps: [
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1200 },
                    { say: 'Click the field: every customer is listed.', do: 'click', target: '.ms-BasePicker-input', pause: 1500 },
                    { say: 'Type to search.', do: 'type', text: 'north', pause: 1200 },
                    { say: 'Pick Northwind Traders.', do: 'click', target: 'text:Northwind Traders', pause: 800 },
                    { say: 'The field reports the record, and the card shows it.', do: 'show', target: '.ms-Persona', pause: 2000 },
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
                    { say: 'Blue Yonder Airlines is the customer. Remove it.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Blue Yonder Airlines is the customer. Remove it.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1000 },
                    { say: 'Click the field: companies and people together.', do: 'click', target: '.ms-BasePicker-input', pause: 2000 },
                    { say: 'Narrow it to people.', do: 'click', target: '.ms-Callout .ms-Link:last-child', pause: 1500 },
                    { say: 'Pick Lidia Holloway.', do: 'click', target: 'text:Lidia Holloway', pause: 800 },
                    { say: 'The field reports the table too: a person.', do: 'show', target: 'text:A person is the customer', pause: 2000 },
                ],
            },
        },
        {
            title: 'Many records',
            text: 'Let the user pick any number of records; each one shows as a pill.',
            example: 'multiple',
            suggestions: ['Allow at most five attendees'],
            demo: {
                steps: [
                    { say: 'Click the field to add someone.', do: 'click', target: '.ms-BasePicker-input', pause: 1200 },
                    { say: 'Type to search.', do: 'type', text: 'ra', pause: 1000 },
                    { say: 'Pick Ravi Patel: a pill and an avatar appear.', do: 'click', target: 'text:Ravi Patel', pause: 1800 },
                    { say: 'Remove Ana Bowman with the cross on her pill.', do: 'click', target: '.ms-BasePicker-itemsWrapper > :first-child [data-icon-name="Cancel"]', pause: 2000 },
                ],
            },
        },
        {
            title: 'Create and open records',
            text: 'New record and a click on a pill open your own form, and what it saves is picked.',
            example: 'navigation',
            suggestions: ['Ask for the supplier\'s category as well'],
            demo: {
                steps: [
                    { say: 'Click a supplier: your own form opens.', do: 'click', target: 'text:Litware Paper', pause: 1800 },
                    { say: 'Close it.', do: 'click', target: 'text:Close', pause: 600 },
                    { say: 'Click the field: New record sits above the results.', do: 'click', target: '.ms-BasePicker-input', pause: 1500 },
                    { say: 'Create a supplier.', do: 'click', target: 'text:New record', pause: 1000 },
                    { say: 'Name it.', do: 'type', text: 'Proseware', pause: 600 },
                    { say: 'Save: the new supplier is picked.', do: 'click', target: 'text:Save', pause: 2200 },
                ],
            },
        },
        {
            title: 'A required record',
            text: 'Hand back an error message and the field shows it until the user picks a record.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
            demo: {
                steps: [
                    { say: 'The carrier is required and still empty.', do: 'show', target: '.talxis__lookupControl', pause: 1500 },
                    { say: 'Open the list.', do: 'click', target: '.ms-BasePicker-input', pause: 1200 },
                    { say: 'Pick a carrier.', do: 'click', target: 'text:Wingtip Express', pause: 800 },
                    { say: 'The error is gone: ready to ship.', do: 'show', target: 'text:Ready to ship.', pause: 2000 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the record, but the user cannot search or remove it.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The claim is approved: the approver cannot change.', do: 'click', target: '.talxis__lookupControl', pause: 1500 },
                    { say: 'Reopen the claim.', do: 'click', target: '.ms-Toggle button', pause: 800 },
                    { say: 'Now the approver can be removed.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Now the approver can be removed.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 800 },
                    { say: 'And another one searched for.', do: 'click', target: '.ms-BasePicker-input', pause: 2000 },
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
                    { say: 'Pick the webcam: the pill takes its icon and colour.', do: 'click', target: 'text:Webcam HD', pause: 2200 },
                ],
            },
        },
    ],
}
