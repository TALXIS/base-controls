import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Text',
    lead: 'One field for names, notes, emails, phone numbers and links, each with the right button.',
    iconName: 'TextField',
    imports: "import { TextField } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'Free text',
            text: 'The field hands you the text when the user leaves it, and shows a hint while it is empty.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'input[placeholder="Such as the name on the shop front"]', label: 'Your hint while empty' }],
                steps: [
                    { say: 'Rename the supplier.', do: 'click', target: 'input[value="Fabrikam Roasters"]', pause: 300 },
                    { say: 'Rename the supplier.', do: 'type', text: 'Northwind Traders', pause: 400 },
                    { say: 'Leave the field: the card above takes the new name.', do: 'click', target: 'input[placeholder="Such as the name on the shop front"]', pause: 1800 },
                    { say: 'Fill in the empty one and its hint goes away.', do: 'type', text: 'Northwind Coffee Bar', pause: 400 },
                    { say: 'Fill in the empty one and its hint goes away.', do: 'click', target: 'input[value="Northwind Traders"]', pause: 2000 },
                ],
            },
            suggestions: ['Add a button that clears the field', 'Focus the field when the page opens'],
        },
        {
            title: 'Long text',
            text: 'Notes get a text area that keeps every line break.',
            example: 'long-text',
            demo: {
                highlights: [{ target: 'textarea', label: 'Three lines, kept as typed' }],
            },
            suggestions: ['Make the text area taller'],
        },
        {
            title: 'Email, phone and web',
            text: 'Each type adds a button that writes the email, calls the number or opens the page.',
            example: 'contact',
            demo: {
                highlights: [{ target: 'input[type="email"]', label: 'Mail button built in' }, { target: 'input[type="tel"]', label: 'Tap to call' }],
                steps: [
                    { say: 'An email address gets a button that writes to it.', do: 'show', target: '[data-icon-name="Mail"]' },
                    { say: 'A phone number gets one that calls it.', do: 'show', target: '[data-icon-name="Phone"]' },
                    { say: 'A web address gets one that opens it.', do: 'show', target: '[data-icon-name="Globe"]' },
                    { say: 'Clear the email address.', do: 'click', target: 'input[type="email"]', pause: 300 },
                    { say: 'Clear the email address.', do: 'type', text: '', pause: 300 },
                    { say: 'With nothing to write to, the mail button turns off.', do: 'click', target: 'input[type="tel"]', pause: 2200 },
                ],
            },
            suggestions: ['Hide the button on the phone field', 'Add a second email address'],
        },
        {
            title: 'Validation messages',
            text: 'Check the text your way and the field shows your message under it.',
            example: 'validation',
            demo: {
                highlights: [{ target: 'text:This is not an email address.', label: 'Your rule, your message' }],
                steps: [
                    { say: 'The invoice email has no domain, so your rule refuses it.', do: 'show', target: 'text:This is not an email address.' },
                    { say: 'Finish the address.', do: 'click', target: 'input[type="email"]', pause: 300 },
                    { say: 'Finish the address.', do: 'type', text: 'invoices@contoso.com', pause: 400 },
                    { say: 'Leave the field: the message goes and the form is ready.', do: 'click', target: 'input[value="Contoso Coffee"]', pause: 2200 },
                ],
            },
            suggestions: ['Only accept addresses at contoso.com', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only, with copy',
            text: 'A read-only field still lets the user copy its value.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '[data-icon-name="Copy"]', label: 'Copy, even when locked' }],
                steps: [
                    { say: 'The account number is read only.', do: 'show', target: 'input[value="ACC-20481-NW"]' },
                    { say: 'Copy it with one click.', do: 'click', target: '[data-icon-name="Copy"]', pause: 2200 },
                ],
            },
            suggestions: ['Make the field editable when a checkbox is ticked'],
        },
        {
            title: 'A character counter',
            text: 'Change the input the field draws: here a length limit and a live counter.',
            example: 'customise',
            demo: {
                highlights: [{ target: '.ms-TextField-description', label: 'Counts as you type' }],
                steps: [
                    { say: 'Write a new message.', do: 'click', target: 'textarea', pause: 300 },
                    { say: 'The counter follows every key.', do: 'type', text: 'Hi Lena, we have added a free bag of our new Colombian roast to your order. See you Friday!', pause: 2200 },
                ],
            },
            suggestions: ['Turn the counter red near the limit', 'Add a label above the input with Fluent\'s `label` prop'],
        },
    ],
}
