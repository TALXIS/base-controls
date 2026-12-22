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
            text: 'The user types, `onSearch` returns the matching records, and you get the one they pick.',
            example: 'basics',
            suggestions: ['Only find customers whose name starts with what the user typed', 'Show at most three results'],
            demo: {
                steps: [
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'hover', target: '.talxis__lookupControl', pause: 600 },
                    { say: 'Contoso Coffee is the customer. Remove it to pick another.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 1200 },
                    { say: 'Type to search: onSearch returns the matches.', do: 'click', target: '.ms-BasePicker-input', pause: 200 },
                    { say: 'Type to search: onSearch returns the matches.', do: 'type', text: 'north', pause: 1500 },
                    { say: 'Pick Northwind Traders.', do: 'click', target: 'text:Northwind Traders', pause: 200 },
                    { say: 'The field reports the record, and the city follows.', do: 'click', target: '[data-id="cell-ships-to"]', pause: 2000 },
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
                    { say: 'Pick Lidia Holloway: a person is the customer now.', do: 'click', target: 'text:Lidia Holloway', pause: 2200 },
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
                    { say: 'Ravi is on leave for the review. Remove his pill.', do: 'click', target: '.TALXIS__input-buttons__root:has(button[title="Ravi Patel"]) [data-icon-name="Cancel"]', pause: 1400 },
                    { say: 'Sofia covers for him. Search for her.', do: 'click', target: '.ms-BasePicker-input', pause: 300 },
                    { say: 'Sofia covers for him. Search for her.', do: 'type', text: 'sof', pause: 1200 },
                    { say: 'Pick her: three attendees again, each a pill.', do: 'click', target: 'text:Sofia Rossi', pause: 2600 },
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
                    { say: 'Click a supplier: your own form opens.', do: 'hover', target: 'text:Litware Paper', pause: 300 },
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
            suggestions: ['Refuse Contoso Freight: it does not ship abroad'],
            demo: {
                steps: [
                    { say: 'The shipment cannot leave without a carrier.', do: 'show', target: 'text:Choose who delivers this shipment.', pause: 1600 },
                    { say: 'Search for Speedy Post: no such carrier, and the list says so.', do: 'click', target: '.ms-BasePicker-input', pause: 300 },
                    { say: 'Search for Speedy Post: no such carrier, and the list says so.', do: 'type', text: 'speedy', pause: 1800 },
                    { say: 'Try wing instead.', do: 'type', text: 'wing', pause: 1000 },
                    { say: 'Pick Wingtip Express: your message goes.', do: 'click', target: 'text:Wingtip Express', pause: 600 },
                    { say: 'Pick Wingtip Express: your message goes.', do: 'click', target: 'text:Shipment SH-7781', pause: 2000 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the record, but the user cannot search or remove it.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The claim is approved, so Grace is locked in: no search, no cross.', do: 'hover', target: '.talxis__lookupControl', pause: 1800 },
                    { say: 'Grace is away. Reopen the claim.', do: 'click', target: '.ms-Toggle button', pause: 900 },
                    { say: 'Now she can be removed, and Lukas searched for.', do: 'hover', target: '.talxis__lookupControl', pause: 400 },
                    { say: 'Now she can be removed, and Lukas searched for.', do: 'click', target: '.talxis__lookupControl [data-icon-name="Cancel"]', pause: 600 },
                    { say: 'Now she can be removed, and Lukas searched for.', do: 'type', text: 'luk', pause: 900 },
                    { say: 'Now she can be removed, and Lukas searched for.', do: 'click', target: 'text:Lukas Novak', pause: 500 },
                    { say: 'Approve it again: Lukas is locked in.', do: 'click', target: '.ms-Toggle button', pause: 2400 },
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
                    { say: 'Pick the webcam: its pill keeps the icon, on your colour.', do: 'click', target: 'text:Webcam HD', pause: 2200 },
                ],
            },
        },
    ],
}
