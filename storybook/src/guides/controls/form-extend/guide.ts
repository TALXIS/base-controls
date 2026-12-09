import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Extend it',
    lead: 'Every piece starts from its default: wrap it, change it, or draw it your way.',
    iconName: 'Puzzle',
    imports: "import { Form, useField } from '@talxis/base-controls'",
    knowledge: ['form', 'extension-model'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A header over the ribbon',
            text: 'Wrap the default ribbon with a header that follows the record.',
            example: 'ribbon',
            demo: {
                steps: [
                    { say: 'Your header sits on the default ribbon and reads the record.', do: 'show', target: '.ms-Persona-primaryText', pause: 1400 },
                    { say: 'Adventure Works now makes its own bikes. Change the industry.', do: 'click', target: 'input[role=combobox]', pause: 200 },
                    { say: 'Adventure Works now makes its own bikes. Change the industry.', do: 'type', text: 'Manufacturing', pause: 300 },
                    { say: 'Adventure Works now makes its own bikes. Change the industry.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'The line under the name follows. Now a new name to match…', do: 'click', target: '[data-id="cell-name"] input', pause: 200 },
                    { say: 'The line under the name follows. Now a new name to match…', do: 'type', text: 'Adventure Works Cycles', pause: 300 },
                    { say: '…and the header has it as soon as you leave the field.', do: 'click', target: '[data-id="cell-phone"] input', pause: 1400 },
                    { say: 'Save from the default ribbon, still in place underneath.', do: 'click', target: 'text:Save', pause: 1800 },
                ],
            },
            suggestions: ['Add a button that clears the phone number', 'Show the website as a link under the name'],
        },
        {
            title: 'A field drawn your way',
            text: 'Draw one field your way: here a star rating bound to the record.',
            example: 'control',
            demo: {
                steps: [
                    { say: 'Invoices now arrive on time, and the customer is delighted. Five stars.', do: 'click', target: 'text:5 of 5 stars', pause: 900 },
                    { say: 'Your stars write a plain number into the record.', do: 'show', target: 'text:Satisfaction in the record: 5', pause: 1400 },
                    { say: 'The form tracks it like any other change.', do: 'show', target: 'text:Unsaved changes', pause: 1200 },
                    { say: 'Note why.', do: 'click', target: 'textarea', pause: 200 },
                    { say: 'Note why.', do: 'type', text: 'Invoices now arrive on time.', pause: 300 },
                    { say: 'Save keeps both.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Show a smiley next to the stars for 4 or more', 'Lock the stars once the form is saved'],
        },
        {
            title: 'Tabs as steps',
            text: 'Keep the default tabs, number them and add Back and Next to make a wizard.',
            example: 'steps',
            demo: {
                steps: [
                    { say: 'Setting up Proseware takes three steps. Next goes to step 2.', do: 'click', target: 'text:Next', pause: 900 },
                    { say: 'Lena has left. Tomás Rivera takes over, and his email comes without a domain.', do: 'click', target: '[data-id="cell-contactname"] input', pause: 200 },
                    { say: 'Lena has left. Tomás Rivera takes over, and his email comes without a domain.', do: 'type', text: 'Tomás Rivera', pause: 300 },
                    { say: 'Lena has left. Tomás Rivera takes over, and his email comes without a domain.', do: 'click', target: '[data-id="cell-email"] input', pause: 200 },
                    { say: 'Lena has left. Tomás Rivera takes over, and his email comes without a domain.', do: 'type', text: 'tomas.rivera', pause: 300 },
                    { say: 'On to billing, the last step, and save from there.', do: 'click', target: 'text:Next', pause: 900 },
                    { say: 'On to billing, the last step, and save from there.', do: 'click', target: 'text:Save', pause: 1000 },
                    { say: 'Save checks every step, not just the open one: the email on step 2 stops it.', do: 'show', target: '.ms-MessageBar', pause: 2200 },
                    { say: 'Back to step 2 to finish the address.', do: 'click', target: 'text:Back', pause: 700 },
                    { say: 'Back to step 2 to finish the address.', do: 'click', target: '[data-id="cell-email"] input', pause: 200 },
                    { say: 'Back to step 2 to finish the address.', do: 'type', text: 'tomas.rivera@proseware.example', pause: 300 },
                    { say: 'Save again: it goes through.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Turn Next into Save on the last step', 'Only let the user go on when the account name is filled in'],
        },
    ],
}
