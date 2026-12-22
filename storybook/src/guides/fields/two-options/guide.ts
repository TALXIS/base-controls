import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Two options',
    lead: 'A switch for a yes or no value, such as consent, a status or a flag.',
    iconName: 'ToggleRight',
    imports: "import { TwoOptions } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'theming'],
    usedIn: ['Sales pipeline'],
    sections: [
        {
            title: 'A switch with your words',
            text: 'Name both sides of the switch; each flip hands back true or false.',
            example: 'basics',
            suggestions: ['Turn every channel off with one button', 'Say Yes and No instead of On and Off'],
            demo: {
                steps: [
                    { say: 'Lena wants a text in place of an app alert. Flip Text messages on.', do: 'click', target: '[data-id="cell-sms"] button', pause: 1500 },
                    { say: 'Flip App alerts off.', do: 'click', target: '[data-id="cell-push"] button', pause: 1200 },
                    { say: 'Your code gets true or false from each one: email and texts it is.', do: 'show', target: '[data-id="cell-reached-by"]', pause: 2400 },
                ],
            },
        },
        {
            title: 'Two options in colour',
            text: 'Give the two options colours and the field becomes a coloured drop-down.',
            example: 'colours',
            suggestions: ['Make Closed grey'],
            demo: {
                steps: [
                    { say: 'A burst pipe shuts the Brighton store for the day.', do: 'click', target: '[data-id="cell-brighton"] .ms-ComboBox-Input', pause: 1000 },
                    { say: 'Pick Closed: the field turns red.', do: 'click', target: 'text:Closed', pause: 1800 },
                    { say: 'Cardiff opens again after its refit.', do: 'click', target: '[data-id="cell-cardiff"] .ms-ComboBox-Input', pause: 900 },
                    { say: 'Pick Open: green. The day\'s picture at a glance.', do: 'click', target: 'text:Open', pause: 2400 },
                ],
            },
        },
        {
            title: 'A switch that opens more fields',
            text: 'Show a field only when the switch makes it matter, and the form stays short.',
            example: 'more-fields',
            suggestions: ['Require the message once the gift is on', 'Also ask for the colour of the ribbon'],
            demo: {
                steps: [
                    { say: 'The cups are for Nina. Flip the gift on.', do: 'click', target: '[data-id="cell-gift"] button', pause: 1200 },
                    { say: 'Four dollars more, and the card asks for a message.', do: 'click', target: '[data-id="cell-message"] input', pause: 900 },
                    { say: 'Four dollars more, and the card asks for a message.', do: 'type', text: 'Happy birthday, Nina!', pause: 1200 },
                    { say: 'She only wants the cups. Flip it off: the message goes, and so do the four dollars.', do: 'click', target: '[data-id="cell-gift"] button', pause: 2800 },
                ],
            },
        },
    ],
}
