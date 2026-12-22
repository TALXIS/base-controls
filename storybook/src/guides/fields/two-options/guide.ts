import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Two options',
    lead: 'A switch for a yes or no value, such as consent, a status or a flag.',
    iconName: 'ToggleRight',
    imports: "import { TwoOptions } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'theming', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A switch with your words',
            text: 'Name both sides of the switch; each flip hands back true or false.',
            example: 'basics',
            suggestions: ['Turn every channel off with one button', 'Say Yes and No instead of On and Off'],
            demo: {
                steps: [
                    { say: 'Lena wants texts in place of app alerts. Flip Text messages on.', do: 'click', target: '[data-id="cell-sms"] button', pause: 1500 },
                    { say: 'Flip App alerts off.', do: 'click', target: '[data-id="cell-push"] button', pause: 1200 },
                    { say: 'Each flip hands back true or false, and the summary reads them.', do: 'show', target: '[data-id="cell-reached-by"]', pause: 2400 },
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
                    { say: 'A burst pipe shuts the Brighton store for the day.', do: 'click', target: '[data-id="cell-harbour"] .ms-ComboBox-Input', pause: 1000 },
                    { say: 'Pick Closed: the field turns red.', do: 'click', target: 'text:Closed', pause: 1800 },
                    { say: 'Cardiff opens again after its refit.', do: 'click', target: '[data-id="cell-castle"] .ms-ComboBox-Input', pause: 900 },
                    { say: 'Pick Open: green. The day\'s picture at a glance.', do: 'click', target: 'text:Open', pause: 2400 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked switch shows its value, but the user cannot flip it.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The bank checked Omar\'s identity, so the switch is locked. Try to flip it.', do: 'click', target: '[data-id="cell-identity"] button', pause: 1200 },
                    { say: 'It stays on Verified: the user sees the value but cannot change it.', do: 'show', target: '[data-id="cell-identity"] .ms-Toggle', pause: 1800 },
                    { say: 'His marketing consent is his own choice: that switch flips.', do: 'click', target: '[data-id="cell-consent"] button', pause: 2200 },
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
                    { say: 'Switch to Czech.', do: 'click', target: '.ms-ComboBox-Input', pause: 1000 },
                    { say: 'Switch to Czech.', do: 'click', target: 'text:Čeština', pause: 1200 },
                    { say: 'The switch now says Ano. Flip it: Ne.', do: 'click', target: '.ms-Toggle button', pause: 2000 },
                ],
            },
        },
    ],
}
