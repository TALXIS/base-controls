import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Form',
    lead: 'Edits one record: the right input per field, layout, checks, unsaved changes and saving.',
    iconName: 'Questionnaire',
    imports: "import { Form, createMemoryRecord } from '@talxis/frontend'",
    knowledge: ['form', 'app'],
    usedIn: ['Customer orders', 'Store openings'],
    sections: [
        {
            title: 'A record you can edit',
            text: 'Nine columns, nine right inputs: money, a date, a choice, a switch. You only name them.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'Contoso doubled its orders. Raise its credit limit to 55,000…', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 200 },
                    { say: 'Contoso doubled its orders. Raise its credit limit to 55,000…', do: 'type', text: '55000', pause: 300 },
                    { say: '…and leave the field: the number turns into money.', do: 'click', target: '[data-id="cell-phone"] input', pause: 300 },
                    { say: '…and leave the field: the number turns into money.', do: 'show', target: '[data-id="cell-creditlimit"] input', pause: 1600 },
                    { say: 'That makes it a key customer.', do: 'click', target: '[role=switch]', pause: 1200 },
                    { say: 'The ribbon tells you two changes wait to be saved.', do: 'show', target: 'text:Unsaved changes', pause: 1600 },
                    { say: 'Save, and the record has them.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: [
                'Add an email field to the form',
                'Show the form\'s current values as JSON under it',
            ],
        },
        {
            title: 'Tabs, columns and sections',
            text: 'Lay fields out in tabs, columns and sections, with as many cells per row as you like.',
            example: 'layout',
            demo: {
                steps: [
                    { say: 'Summary sets Contact and Company side by side, in two columns.', do: 'show', target: 'text:Company', pause: 1500 },
                    { say: 'Fabrikam moved to Hamburg. The address is on its own tab.', do: 'click', target: '[data-id="tab-header-address"]', pause: 1000 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'click', target: '[data-id="cell-street"] input', pause: 200 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'type', text: 'Am Sandtorkai 50', pause: 300 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'click', target: '[data-id="cell-postalcode"] input', pause: 200 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'type', text: '20457', pause: 300 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'click', target: '[data-id="cell-city"] input', pause: 200 },
                    { say: 'Two cells a row, the street across both, labels on top. Type the new address.', do: 'type', text: 'Hamburg', pause: 600 },
                    { say: 'Look back at Summary…', do: 'click', target: '[data-id="tab-header-summary"]', pause: 1000 },
                    { say: '…and return: the unsaved address is still there.', do: 'click', target: '[data-id="tab-header-address"]', pause: 900 },
                    { say: '…and return: the unsaved address is still there.', do: 'show', target: '[data-id="cell-city"] input', pause: 1500 },
                ],
            },
            suggestions: [
                'Add a third tab called Notes with a description field',
                'Put the labels above the fields in the Contact section',
            ],
        },
        {
            title: 'Required fields and your rules',
            text: 'The column says what is required. The form can require or recommend more, and add your rules.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'Jana is a new contact. Save her as she is.', do: 'click', target: 'text:Save', pause: 2000 },
                    { say: 'Two things stop it: no email, and a mobile without +420. Fix the mobile.', do: 'click', target: '[data-id="cell-mobilephone"] input', pause: 200 },
                    { say: 'Two things stop it: no email, and a mobile without +420. Fix the mobile.', do: 'type', text: '+420 602 123 456', pause: 600 },
                    { say: 'Leave the field and your rule is met. Now the email.', do: 'click', target: '[data-id="cell-email"] input', pause: 200 },
                    { say: 'Leave the field and your rule is met. Now the email.', do: 'type', text: 'jana.novakova@contoso.example', pause: 300 },
                    { say: 'Save again: it goes through. Job title is only recommended, so empty is fine.', do: 'click', target: 'text:Save', pause: 2400 },
                ],
            },
            suggestions: [
                'Make the postal code required',
                'Only accept email addresses at contoso.example',
            ],
        },
        {
            title: 'Read-only fields',
            text: 'Lock any field, or all of them, and a lock shows by its label.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '[data-icon-name="Lock"]', label: 'Always read-only' }],
                steps: [
                    { say: 'Until the invoice goes out, the amount can still change.', do: 'click', target: '[data-id="cell-amount"] input', pause: 200 },
                    { say: 'Until the invoice goes out, the amount can still change.', do: 'type', text: '12980', pause: 600 },
                    { say: 'Send it to the customer: every field locks.', do: 'click', target: 'button[role=switch]', pause: 1600 },
                    { say: 'Each one shows a lock, like the invoice number that never opens.', do: 'show', target: '[data-id="cell-amount"] input', pause: 2000 },
                ],
            },
            suggestions: [
                'Lock the amount once the payment terms are Net 60',
            ],
        },
    ],
}
