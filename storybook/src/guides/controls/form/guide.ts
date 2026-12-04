import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Form',
    lead: 'Edits one record: the right input per field, layout, checks, unsaved changes and saving.',
    iconName: 'Questionnaire',
    imports: "import { Form, createMemoryRecord } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    usedIn: ['Account form', 'Store openings'],
    sections: [
        {
            title: 'A record you can edit',
            text: 'Hand it a record and every field gets the input its type needs.',
            example: 'basics',
            demo: {
                highlights: [{ target: '[data-id="cell-creditlimit"]', label: 'Currency input' }, { target: 'text:Save', label: 'Saves the record' }],
                steps: [
                    { say: 'Each field gets the input for its type: text, phone, email, currency, date.', do: 'show', target: '[data-id="cell-creditlimit"]' },
                    { say: 'Type letters into the credit limit…', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 300 },
                    { say: 'Type letters into the credit limit…', do: 'type', text: 'lots', pause: 300 },
                    { say: 'Type letters into the credit limit…', do: 'press', text: 'Tab', pause: 800 },
                    { say: 'Save checks the value: it is not a number.', do: 'click', target: 'text:Save', pause: 2500 },
                ],
            },
            suggestions: [
                'Add a website field to the form',
                'Show the form\'s current values as JSON under it',
            ],
        },
        {
            title: 'Tabs, columns and sections',
            text: 'Lay fields out in tabs, columns and sections, with as many cells per row as you like.',
            example: 'layout',
            demo: {
                highlights: [{ target: '[data-id="tab-header-address"]', label: 'A second tab' }],
                steps: [
                    { say: 'Two columns, each with a section.', do: 'show', target: 'text:Company' },
                    { say: 'Open the Address tab.', do: 'click', target: '[data-id="tab-header-address"]', pause: 1200 },
                    { say: 'Its section puts two cells in a row, with labels on top.', do: 'show', target: 'text:Head office', pause: 2000 },
                ],
            },
            suggestions: [
                'Add a third tab called Notes with a description field',
                'Put the labels above the fields in the Contact section',
            ],
        },
        {
            title: 'Required fields and your rules',
            text: 'Required and recommended fields come from the column, and you can add rules of your own.',
            example: 'validation',
            demo: {
                highlights: [{ target: '[data-id="cell-mobilephone"]', label: 'No country code yet' }],
                steps: [
                    { say: 'Save: the empty email and the mobile without +420 stop it.', do: 'click', target: 'text:Save', pause: 2200 },
                    { say: 'Add the country code…', do: 'click', target: '[data-id="cell-mobilephone"] input', pause: 300 },
                    { say: 'Add the country code…', do: 'type', text: '+420 602 123 456', pause: 300 },
                    { say: 'Add the country code…', do: 'press', text: 'Tab', pause: 600 },
                    { say: 'The rule is met: only the email is left.', do: 'click', target: 'text:Save', pause: 2500 },
                ],
            },
            suggestions: [
                'Make the postal code required',
                'Only accept email addresses at contoso.example',
            ],
        },
        {
            title: 'A save the server refuses',
            text: 'The form saves through your API, and what your server refuses comes back as a message.',
            example: 'saving',
            demo: {
                highlights: [{ target: '[data-id="cell-creditlimit"]', label: 'Over 50,000 is refused' }],
                steps: [
                    { say: 'Raise the credit limit to 60,000…', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 300 },
                    { say: 'Raise the credit limit to 60,000…', do: 'type', text: '60000', pause: 300 },
                    { say: 'Raise the credit limit to 60,000…', do: 'press', text: 'Tab', pause: 800 },
                    { say: 'The form knows there are unsaved changes. Save…', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'The server refuses it and says why.', do: 'show', target: '.ms-MessageBar', pause: 2500 },
                ],
            },
            suggestions: [
                'Save on its own after each change',
                'Show a success message after every save',
            ],
        },
        {
            title: 'Read-only fields',
            text: 'Lock any field, or all of them, and a lock shows by its label.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '[data-icon-name="Lock"]', label: 'Always read-only' }],
                steps: [
                    { say: 'The invoice number is always locked.', do: 'show', target: '[data-icon-name="Lock"]' },
                    { say: 'Once the invoice is sent, lock the rest.', do: 'click', target: 'button[role=switch]', pause: 2500 },
                ],
            },
            suggestions: [
                'Lock the amount once the payment terms are Net 60',
            ],
        },
    ],
}
