import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Two options',
    lead: 'A switch for a yes or no value, such as consent, a status or a flag.',
    iconName: 'ToggleRight',
    imports: "import { TwoOptions } from '@talxis/base-controls'",
    knowledge: ['form', 'theming', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A switch with your words',
            text: 'Name both sides of the switch; each flip hands back true or false.',
            example: 'basics',
            suggestions: ['Turn every channel off with one button', 'Say Yes and No instead of On and Off'],
            demo: {
                steps: [
                    { say: 'Text messages are off.', do: 'show', target: 'text:Text messages', pause: 1200 },
                    { say: 'Flip the switch: they are on.', do: 'click', target: '.ms-Stack:nth-child(3) .ms-Toggle button', pause: 1500 },
                    { say: 'Flip push notifications off.', do: 'click', target: '.ms-Stack:nth-child(4) .ms-Toggle button', pause: 2000 },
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
                    { say: 'Open the status of Harbour Street.', do: 'click', target: '.ms-ComboBox-Input', pause: 1500 },
                    { say: 'Pick Closed: the field turns red.', do: 'click', target: 'text:Closed', pause: 2200 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked switch shows its value, but the user cannot flip it.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The bank checked this, so the switch is locked.', do: 'show', target: '.ms-Toggle', pause: 1200 },
                    { say: 'Click it: it does not move.', do: 'click', target: '.ms-Toggle button', pause: 2000 },
                ],
            },
        },
        {
            title: 'Yes and No in your language',
            text: 'A switch without labels says Yes or No, and a labels provider translates them.',
            example: 'labels',
            suggestions: ['Add a French tab with Oui and Non'],
            demo: {
                steps: [
                    { say: 'In English the switch says Yes.', do: 'show', target: '.ms-Toggle', pause: 1200 },
                    { say: 'Switch to Czech.', do: 'click', target: 'text:Čeština', pause: 800 },
                    { say: 'Now it says Ano.', do: 'show', target: '.ms-Toggle', pause: 1500 },
                    { say: 'Flip it: Ne.', do: 'click', target: '.ms-Toggle button', pause: 2000 },
                ],
            },
        },
    ],
}
