import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Fields that work together',
    lead: 'Fields that react to each other, fill in from your code and warn in your words.',
    iconName: 'Flow',
    imports: "import { Form, IFormApi, useField } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'One answer changes others',
            text: 'One answer locks, requires or shows other fields and whole sections.',
            example: 'depends',
            demo: {
                highlights: [{ target: '[data-id="cell-ponumber"]', label: 'Locked while paid by card' }],
                steps: [
                    { say: 'Paid by card, so no purchase order is needed.', do: 'show', target: '[data-id="cell-ponumber"]' },
                    { say: 'Switch Payment to Invoice…', do: 'click', target: 'input[role=combobox]', pause: 300 },
                    { say: 'Switch Payment to Invoice…', do: 'type', text: 'Invoice', pause: 300 },
                    { say: 'Switch Payment to Invoice…', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'Purchase order opens and becomes required.', do: 'show', target: '[data-id="cell-ponumber"]', pause: 1500 },
                    { say: 'Deliver elsewhere shows the delivery address, required too.', do: 'click', target: 'button[role=switch]', pause: 1500 },
                    { say: 'Save: all three empty fields stop it.', do: 'click', target: 'text:Save', pause: 2500 },
                ],
            },
            suggestions: ['Make the city required only when the street is filled in', 'Hide Purchase order completely while Payment is Card'],
        },
        {
            title: 'Fill fields from your code',
            text: 'Your code fills fields in through the form\'s API, just as if the user had typed.',
            example: 'fill',
            demo: {
                highlights: [{ target: '.ms-Dropdown', label: 'Fills the form below' }],
                steps: [
                    { say: 'Pick a company from the register.', do: 'click', target: '.ms-Dropdown', pause: 800 },
                    { say: 'Pick a company from the register.', do: 'click', target: 'text:Fourth Coffee Ltd (09877321)', pause: 1200 },
                    { say: 'Every field is filled in, and the form has unsaved changes.', do: 'show', target: 'text:Unsaved changes', pause: 1500 },
                    { say: 'Save keeps them.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Add a Clear button that empties every field', 'Show the form\'s data as JSON under it with getData'],
        },
        {
            title: 'Messages of your own',
            text: 'Show warnings and notes of your own above the form\'s own errors.',
            example: 'messages',
            demo: {
                highlights: [{ target: '.ms-MessageBar', label: 'Your warning, from the values' }],
                steps: [
                    { say: 'Unpaid invoices are over the credit limit, so you warn.', do: 'show', target: '.ms-MessageBar' },
                    { say: 'Put credit on hold: a note joins the warning.', do: 'click', target: 'button[role=switch]', pause: 1500 },
                    { say: 'Raise the limit to 40,000…', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 300 },
                    { say: 'Raise the limit to 40,000…', do: 'type', text: '40000', pause: 300 },
                    { say: 'Raise the limit to 40,000…', do: 'press', text: 'Tab', pause: 600 },
                    { say: 'The warning is gone; the note stays.', do: 'show', target: '.ms-MessageBar', pause: 2000 },
                ],
            },
            suggestions: ['Turn the warning into an error once the balance is twice the limit', 'Add a success message after every save'],
        },
    ],
}
