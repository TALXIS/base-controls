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
                steps: [
                    { say: 'Rename the supplier.', do: 'click', target: '[data-id="cell-company"] input', pause: 300 },
                    { say: 'Rename the supplier.', do: 'type', text: 'Northwind Traders', pause: 400 },
                    { say: 'Leave the field: the section title takes the new name.', do: 'click', target: '[data-id="cell-trading-name"] input', pause: 2000 },
                    { say: 'Fill in the empty one: its hint goes away.', do: 'type', text: 'Northwind Coffee Bar', pause: 400 },
                    { say: 'Fill in the empty one: its hint goes away.', do: 'click', target: '[data-id="cell-company"] input', pause: 2000 },
                ],
            },
            suggestions: ['Add a button that clears the field', 'Focus the field when the page opens'],
        },
        {
            title: 'Long text',
            text: 'Notes get a text area that keeps every line break.',
            example: 'long-text',
            demo: {
                steps: [
                    { say: 'The driver reads the notes as a list, one line each.', do: 'show', target: '[data-id="cell-slip"]', pause: 1600 },
                    { say: 'Rewrite them: each Enter starts a new instruction.', do: 'click', target: '[data-id="cell-notes"] textarea', pause: 300 },
                    { say: 'Rewrite them: each Enter starts a new instruction.', do: 'type', text: 'Ring at the back.\nAsk for Marek.\nFragile: glass inside.', pause: 600 },
                    { say: 'Leave the field: the slip lists three lines, just as typed.', do: 'click', target: '[data-id="cell-contact"] input', pause: 2600 },
                ],
            },
            suggestions: ['Make the text area taller'],
        },
        {
            title: 'Email, phone and web',
            text: 'Each type adds a button that writes the email, calls the number or opens the page.',
            example: 'contact',
            demo: {
                highlights: [{ target: '[data-id="cell-email"] [data-icon-name="Mail"]', label: 'Mail button built in' }],
                steps: [
                    { say: 'Lena leaves Contoso Coffee. Clear her email.', do: 'click', target: '[data-id="cell-email"] input', pause: 300 },
                    { say: 'Lena leaves Contoso Coffee. Clear her email.', do: 'type', text: '', pause: 300 },
                    { say: 'With nothing to write to, the mail button turns off.', do: 'click', target: '[data-id="cell-mobile"] input', pause: 2000 },
                    { say: 'She joins Fourth Coffee. Type her new address.', do: 'click', target: '[data-id="cell-email"] input', pause: 300 },
                    { say: 'She joins Fourth Coffee. Type her new address.', do: 'type', text: 'lena@fourthcoffee.com', pause: 300 },
                    { say: 'Leave the field: the mail button is back, ready to write to her.', do: 'click', target: '[data-id="cell-mobile"] input', pause: 2400 },
                ],
            },
            suggestions: ['Hide the button on the phone field', 'Add a second email address'],
        },
        {
            title: 'Validation messages',
            text: 'Check the text your way and the field shows your message under it.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'No domain, so your rule refuses it. Finish the address.', do: 'click', target: '[data-id="cell-email"] input', pause: 300 },
                    { say: 'No domain, so your rule refuses it. Finish the address.', do: 'type', text: 'invoices@contoso.com', pause: 400 },
                    { say: 'Leave the field: your message goes away.', do: 'click', target: '[data-id="cell-company"] input', pause: 2500 },
                ],
            },
            suggestions: ['Only accept addresses at contoso.com', 'Also refuse addresses at gmail.com'],
        },
        {
            title: 'Read only, with copy',
            text: 'A read-only field still lets the user copy its value.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '[data-id="cell-account-number"] [data-icon-name="Copy"]', label: 'Copy, even when locked' }],
                steps: [
                    { say: 'Finance needs the account number for a transfer, but the field is locked.', do: 'show', target: '[data-id="cell-account-number"] input', pause: 1600 },
                    { say: 'Its copy button still works: click it.', do: 'click', target: '[data-id="cell-account-number"] [data-icon-name="Copy"]', pause: 600 },
                    { say: 'The button says Copied, and the number is on the clipboard.', do: 'show', target: 'text:Copied', pause: 2400 },
                ],
            },
            suggestions: ['Make the field editable when a checkbox is ticked'],
        },
        {
            title: 'A character counter',
            text: 'Change the input the field draws: here a length limit and a live counter.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-id="cell-message"] .ms-TextField-description', label: 'Counts as you type' }],
                steps: [
                    { say: 'One text holds 160 characters. Write Lena a new message.', do: 'click', target: '[data-id="cell-message"] textarea', pause: 300 },
                    { say: 'Your counter under the input follows every key.', do: 'type', text: 'Hi Lena, we added a free bag of our new Colombian roast to your order. See you Friday!', pause: 2500 },
                ],
            },
            suggestions: ['Turn the counter red near the limit', 'Add a label above the input with Fluent\'s `label` prop'],
        },
    ],
}
