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
                highlights: [{ target: '.talxis__lookupControl', label: 'Search your customers' }],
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
                highlights: [{ target: '.talxis__lookupControl', label: 'A company or a person' }],
                steps: [],
            },
        },
        {
            title: 'Many records',
            text: 'Let the user pick any number of records; each one shows as a pill.',
            example: 'multiple',
            suggestions: ['Allow at most five attendees'],
            demo: {
                highlights: [{ target: '.talxis__lookupControl', label: 'One pill per attendee' }],
                steps: [],
            },
        },
        {
            title: 'Create and open records',
            text: 'New record and a click on a pill open your own form, and what it saves is picked.',
            example: 'navigation',
            suggestions: ['Ask for the supplier\'s category as well'],
            demo: {
                highlights: [{ target: 'text:Litware Paper', label: 'Click to open' }],
                steps: [],
            },
        },
        {
            title: 'A required record',
            text: 'Hand back an error message and the field shows it until the user picks a record.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
            demo: {
                highlights: [{ target: '.talxis__lookupControl', label: 'Required: still empty' }],
                steps: [],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the record, but the user cannot search or remove it.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '.talxis__lookupControl', label: 'Locked' }],
                steps: [],
            },
        },
        {
            title: 'Change what it draws',
            text: 'Add icons, details and colour to the results and the pill the lookup draws.',
            example: 'customise',
            suggestions: ['Use a light green pill instead', 'Show the price only, without the code'],
            demo: {
                highlights: [{ target: '.talxis__lookupControl', label: 'Icon and colour of your own' }],
                steps: [],
            },
        },
    ],
}
