import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Option set',
    lead: 'A drop-down for one value from a fixed list, such as a stage or a status.',
    iconName: 'Dropdown',
    imports: "import { OptionSet } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'theming'],
    usedIn: ['Customer orders', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Pick one option',
            text: 'List the options; the field hands back the number of the one the user picks.',
            example: 'basics',
            suggestions: ['Add a Same day option for $29', 'Start with no shipping method'],
            demo: {
                steps: [
                    { say: 'The customer needs the parcel tomorrow. Click Shipping.', do: 'click', target: '[data-id="cell-shipping"] .ms-ComboBox-Input', pause: 900 },
                    { say: 'Type N: the field jumps to Next day.', do: 'type', text: 'N', pause: 1000 },
                    { say: 'Enter picks it: here tomorrow, for $19.', do: 'press', text: 'Enter', pause: 2200 },
                    { say: 'Too dear. Type P for Pick up in store, then Enter.', do: 'click', target: '.ms-ComboBox-Input', pause: 300 },
                    { say: 'Too dear. Type P for Pick up in store, then Enter.', do: 'type', text: 'P', pause: 800 },
                    { say: 'Ready in 2 hours, and free.', do: 'press', text: 'Enter', pause: 2400 },
                ],
            },
        },
        {
            title: 'Options in colour',
            text: 'Give each option a colour and the field wears the colour of the chosen one.',
            example: 'colours',
            suggestions: ['Use softer colours', 'Add a Negotiation stage'],
            demo: {
                steps: [
                    { say: 'Litware signs for the 40 laptops. Open the stage of the deal.', do: 'click', target: '[data-id="cell-litware"] .ms-ComboBox-Input', pause: 1200 },
                    { say: 'Pick Won: the field turns green.', do: 'click', target: 'text:Won', pause: 1800 },
                    { say: 'The Proseware pilot falls through.', do: 'click', target: '[data-id="cell-proseware"] .ms-ComboBox-Input', pause: 900 },
                    { say: 'Pick Lost: red, at a glance.', do: 'click', target: 'text:Lost', pause: 2400 },
                ],
            },
        },
        {
            title: 'Icons beside options',
            text: 'Wrap what the field draws to add an icon to the value and to each option.',
            example: 'customise',
            suggestions: ['Make Urgent options bold', 'Turn off Urgent for this ticket'],
            demo: {
                steps: [
                    { say: 'The printer works again after a restart. Lower the priority.', do: 'click', target: '.ms-ComboBox-Input', pause: 1600 },
                    { say: 'Each option has your icon beside it. Pick Low.', do: 'click', target: 'text:Low', pause: 900 },
                    { say: 'The red warning turns into a plain arrow, and the team has three days.', do: 'show', target: '[data-id="cell-answer-within"] input', pause: 2200 },
                ],
            },
        },
    ],
}
