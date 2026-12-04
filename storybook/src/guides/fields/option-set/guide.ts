import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Option set',
    lead: 'A drop-down for one value from a fixed list, such as a stage or a status.',
    iconName: 'Dropdown',
    imports: "import { OptionSet } from '@talxis/base-controls'",
    knowledge: ['form', 'theming'],
    usedIn: ['Account form', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Pick one option',
            text: 'List the options; the field hands back the number of the one the user picks.',
            example: 'basics',
            suggestions: ['Add a Same day option for $29', 'Start with no shipping method'],
            demo: {
                steps: [
                    { say: 'The customer needs the parcel tomorrow. Click Shipping.', do: 'click', target: '.ms-ComboBox-Input', pause: 900 },
                    { say: 'Type N: the field jumps to Next day.', do: 'type', text: 'N', pause: 1000 },
                    { say: 'Enter picks it, and the delivery line follows: tomorrow, $19.', do: 'press', text: 'Enter', pause: 2200 },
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
                    { say: 'Litware signs for the 40 laptops. Open its stage.', do: 'click', target: '[data-id="cell-litware"] .ms-ComboBox-Input', pause: 1200 },
                    { say: 'Pick Won: the field turns green.', do: 'click', target: 'text:Won', pause: 1800 },
                    { say: 'The Proseware pilot falls through.', do: 'click', target: '[data-id="cell-proseware"] .ms-ComboBox-Input', pause: 900 },
                    { say: 'Pick Lost: red, at a glance.', do: 'click', target: 'text:Lost', pause: 2400 },
                ],
            },
        },
        {
            title: 'A required choice',
            text: 'Hand back an error message and the field shows it until the user picks.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
            demo: {
                steps: [
                    { say: 'The return cannot go through without a reason.', do: 'show', target: 'text:Tell us why you are returning it.', pause: 1600 },
                    { say: 'Open the reasons and pick Wrong size: the message goes.', do: 'click', target: '.ms-ComboBox-Input', pause: 900 },
                    { say: 'Open the reasons and pick Wrong size: the message goes.', do: 'click', target: 'text:Wrong size', pause: 1800 },
                    { say: 'Clear it with the cross, and your rule asks again.', do: 'hover', target: '.ms-ComboBox', pause: 400 },
                    { say: 'Clear it with the cross, and your rule asks again.', do: 'click', target: '.ms-ComboBox [data-icon-name="Cancel"]', pause: 2400 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the value in colour, but its list does not open.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'A paid invoice is locked: click the status, and no list opens.', do: 'click', target: '.ms-ComboBox-Input', pause: 1400 },
                    { say: 'The payment bounced. Unlock the invoice.', do: 'click', target: '.ms-Toggle button', pause: 800 },
                    { say: 'Now the list opens. Mark it Overdue: the field turns red.', do: 'click', target: '.ms-ComboBox-Input', pause: 800 },
                    { say: 'Now the list opens. Mark it Overdue: the field turns red.', do: 'click', target: 'text:Overdue', pause: 1600 },
                    { say: 'Lock it again: the red stays, the list does not open.', do: 'click', target: '.ms-Toggle button', pause: 2200 },
                ],
            },
        },
        {
            title: 'Icons beside options',
            text: 'Wrap what the field draws to add an icon to the value and to each option.',
            example: 'customise',
            suggestions: ['Make Urgent options bold', 'Turn off Urgent for this ticket'],
            demo: {
                highlights: [{ target: '.talxis-combobox__prefix-buttons', label: 'Icon of the value' }],
                steps: [
                    { say: 'The printer works again after a restart. Lower the priority.', do: 'click', target: '.ms-ComboBox-Input', pause: 1600 },
                    { say: 'Each option has your icon beside it. Pick Low.', do: 'click', target: 'text:Low', pause: 900 },
                    { say: 'The red warning before the value turns into a grey arrow.', do: 'show', target: '.talxis-combobox__prefix-buttons', pause: 2200 },
                ],
            },
        },
    ],
}
