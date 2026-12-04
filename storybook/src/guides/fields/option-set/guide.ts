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
                    { say: 'Open the list.', do: 'click', target: '.ms-ComboBox-Input', pause: 1200 },
                    { say: 'Pick Next day.', do: 'click', target: 'text:Next day', pause: 800 },
                    { say: 'The field reports it, and the delivery and price follow.', do: 'show', target: 'text:Arrives tomorrow', pause: 2000 },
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
                    { say: 'Open the stage of the Litware deal: each option in its colour.', do: 'click', target: '.ms-ComboBox-Input', pause: 2000 },
                    { say: 'Pick Won: the field turns green.', do: 'click', target: 'text:Won', pause: 2000 },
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
                    { say: 'The reason is required and still empty.', do: 'click', target: '.ms-ComboBox-Input', pause: 1200 },
                    { say: 'Pick a reason.', do: 'click', target: 'text:Wrong size', pause: 800 },
                    { say: 'The error is gone, and the return can be sent.', do: 'show', target: 'text:Send return', pause: 2000 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the value in colour, but its list does not open.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'Click the status: the list stays shut.', do: 'click', target: '.ms-ComboBox-Input', pause: 1500 },
                    { say: 'Unlock the invoice.', do: 'click', target: '.ms-Toggle button', pause: 800 },
                    { say: 'Now the list opens.', do: 'click', target: '.ms-ComboBox-Input', pause: 2000 },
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
                    { say: 'Open the list: each priority has its icon.', do: 'click', target: '.ms-ComboBox-Input', pause: 1800 },
                    { say: 'Pick Low.', do: 'click', target: 'text:Low', pause: 800 },
                    { say: 'The icon before the value follows.', do: 'show', target: '.talxis-combobox__prefix-buttons', pause: 2000 },
                ],
            },
        },
    ],
}
