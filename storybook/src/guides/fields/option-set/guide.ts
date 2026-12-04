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
                highlights: [{ target: '.ms-ComboBox', label: 'Pick a shipping method' }],
                steps: [],
            },
        },
        {
            title: 'Options in colour',
            text: 'Give each option a colour and the field wears the colour of the chosen one.',
            example: 'colours',
            suggestions: ['Use softer colours', 'Add a Negotiation stage'],
            demo: {
                highlights: [{ target: 'text:Won', label: 'Each stage in its colour' }],
                steps: [],
            },
        },
        {
            title: 'A required choice',
            text: 'Hand back an error message and the field shows it until the user picks.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
            demo: {
                highlights: [{ target: '.ms-ComboBox', label: 'Required: still empty' }],
                steps: [],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows the value in colour, but its list does not open.',
            example: 'read-only',
            demo: {
                highlights: [{ target: '.ms-ComboBox', label: 'Locked' }],
                steps: [],
            },
        },
        {
            title: 'Icons beside options',
            text: 'Wrap what the field draws to add an icon to the value and to each option.',
            example: 'customise',
            suggestions: ['Make Urgent options bold', 'Turn off Urgent for this ticket'],
            demo: {
                highlights: [{ target: '.ms-ComboBox', label: 'An icon per priority' }],
                steps: [],
            },
        },
    ],
}
