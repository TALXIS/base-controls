import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Text',
    lead: 'One field for names, notes, emails, phone numbers and links, each with the right button.',
    iconName: 'TextField',
    imports: "import { TextField } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app'],
    usedIn: ['Customer orders'],
    sections: [
        {
            title: 'Name, email, phone and web',
            text: 'Say what the text is, and the field adds a button that writes, calls or opens the page.',
            example: 'contact',
            demo: {
                steps: [
                    { say: 'Lena moves to Fourth Coffee. Type her new address.', do: 'click', target: '[data-id="cell-email"] input', pause: 300 },
                    { say: 'Lena moves to Fourth Coffee. Type her new address.', do: 'type', text: 'lena@fourthcoffee.example', pause: 400 },
                    { say: 'She takes a new name too: the title of the card follows.', do: 'click', target: '[data-id="cell-name"] input', pause: 300 },
                    { say: 'She takes a new name too: the title of the card follows.', do: 'type', text: 'Lena Dvořáková', pause: 300 },
                    { say: 'She takes a new name too: the title of the card follows.', do: 'click', target: '[data-id="cell-mobile"] input', pause: 1800 },
                    { say: 'One click calls her…', do: 'hover', target: '[data-id="cell-mobile"] [data-icon-name="Phone"]', pause: 1400 },
                    { say: '…and one writes to the address you just typed.', do: 'hover', target: '[data-id="cell-email"] [data-icon-name="Mail"]', pause: 2000 },
                ],
            },
            suggestions: ['Hide the button on the phone field', 'Add a second email address'],
        },
        {
            title: 'Long text',
            text: 'Notes get a text area that keeps every line, with a hint while it is empty.',
            example: 'long-text',
            demo: {
                steps: [
                    { say: 'The driver knows nothing yet. Write one instruction a line.', do: 'click', target: '[data-id="cell-notes"] textarea', pause: 800 },
                    { say: 'The driver knows nothing yet. Write one instruction a line.', do: 'type', text: 'Ring at the back.\nAsk for Marek.\nFragile: glass inside.', pause: 600 },
                    { say: 'Leave the field: the driver gets three numbered instructions.', do: 'click', target: '[data-id="cell-contact"] input', pause: 2800 },
                ],
            },
            suggestions: ['Make the text area taller', 'Warn when there are more than five instructions'],
        },
        {
            title: 'A counter and a prefix',
            text: 'Change the input the field draws, such as a live counter or the start of a web address.',
            example: 'counter',
            demo: {
                steps: [
                    { say: 'Search results show 60 characters. Say more about these beans.', do: 'click', target: '[data-id="cell-title"] input', pause: 300 },
                    { say: 'The counter follows every key.', do: 'type', text: 'Fresh coffee beans, roasted in Brno every Monday', pause: 1200 },
                    { say: 'The address has a fixed start: type only the end.', do: 'click', target: '[data-id="cell-address"] input', pause: 300 },
                    { say: 'The address has a fixed start: type only the end.', do: 'type', text: 'fresh-coffee-beans', pause: 400 },
                    { say: 'Leave the field: this is what a shopper finds.', do: 'click', target: '[data-id="cell-title"] input', pause: 2400 },
                ],
            },
            suggestions: ['Turn the counter red near the limit', 'Add a description of at most 160 characters'],
        },
        {
            title: 'Your own check',
            text: 'Check the text your way, and the field shows your message until it is right.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'Two digits are missing, so your rule refuses the number. Type it in full.', do: 'click', target: '[data-id="cell-vat-number"] input', pause: 800 },
                    { say: 'Two digits are missing, so your rule refuses the number. Type it in full.', do: 'type', text: 'CZ27082440', pause: 400 },
                    { say: 'Leave the field: your message goes.', do: 'click', target: '[data-id="cell-email"] input', pause: 2500 },
                ],
            },
            suggestions: ['Also accept Slovak numbers, SK and 10 digits', 'Only accept emails at contoso.example'],
        },
        {
            title: 'Copy or clear in one click',
            text: 'Add a copy button, which works on a read-only field too, or a button that clears.',
            example: 'copy-and-clear',
            demo: {
                steps: [
                    { say: 'The account number is locked, but the bank still needs it: one click copies it.', do: 'hover', target: '[data-id="cell-account"] [data-icon-name="Copy"]', pause: 2400 },
                    { say: 'The reference is from last month. Clear it.', do: 'click', target: '[data-id="cell-reference"] [data-icon-name="Cancel"]', pause: 900 },
                    { say: 'Type the new one.', do: 'type', text: 'Invoice 2057, April', pause: 2000 },
                ],
            },
            suggestions: ['Show the buttons only while the mouse is over the field'],
        },
    ],
}
