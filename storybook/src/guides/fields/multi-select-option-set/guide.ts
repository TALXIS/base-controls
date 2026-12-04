import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Multi-select option set',
    lead: 'A drop-down for any number of values from a fixed list, such as tags or days.',
    iconName: 'MultiSelect',
    imports: "import { MultiSelectOptionSet } from '@talxis/base-controls'",
    knowledge: ['form', 'theming'],
    sections: [
        {
            title: 'Pick several options',
            text: 'The user ticks as many options as they like; you get the number of each one.',
            example: 'basics',
            suggestions: ['Start with English only', 'List the chosen languages under the field'],
            demo: {
                steps: [
                    { say: 'Open the list.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1200 },
                    { say: 'Tick French.', do: 'click', target: 'text:French', pause: 800 },
                    { say: 'And German.', do: 'click', target: 'text:German', pause: 800 },
                    { say: 'The field reports every pick: four languages now.', do: 'show', target: '.ms-ComboBox', pause: 2200 },
                ],
            },
        },
        {
            title: 'Coloured pills',
            text: 'Give each option a colour and every pick shows as a pill in it.',
            example: 'colours',
            suggestions: ['Use softer colours', 'Add a Nut-free tag'],
            demo: {
                steps: [
                    { say: 'Open the list: each tag in its colour.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1500 },
                    { say: 'Tick Gluten-free.', do: 'click', target: 'text:Gluten-free', pause: 800 },
                    { say: 'A new pill appears in its colour.', do: 'show', target: '.talxis__multiSelectOptionSet__colorfulOptions', pause: 2200 },
                ],
            },
        },
        {
            title: 'Rules on the picks',
            text: 'Check the picks and hand back an error message; here three days at most.',
            example: 'validation',
            suggestions: ['Require exactly two days', 'Show the error only as a red outline'],
            demo: {
                steps: [
                    { say: 'Four days is one too many.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1500 },
                    { say: 'Untick Friday.', do: 'click', target: 'text:Friday', pause: 800 },
                    { say: 'Three days: the error is gone.', do: 'show', target: '.ms-ComboBox', pause: 2200 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows every pick, but its list does not open.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'Click the certificates: the list stays shut.', do: 'click', target: '.ms-ComboBox', pause: 1500 },
                    { say: 'Unlock the supplier.', do: 'click', target: '.ms-Toggle button', pause: 800 },
                    { say: 'Now the list opens.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 2200 },
                ],
            },
        },
        {
            title: 'Shortcuts in the list',
            text: 'Add buttons under the options that pick several at once.',
            example: 'customise',
            suggestions: ['Add a None button that clears the days', 'Close the list after a shortcut is used'],
            demo: {
                steps: [
                    { say: 'Open the list: shortcuts sit under the options.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1500 },
                    { say: 'Click Weekdays: five days at once.', do: 'click', target: 'text:Weekdays', pause: 2200 },
                ],
            },
        },
    ],
}
