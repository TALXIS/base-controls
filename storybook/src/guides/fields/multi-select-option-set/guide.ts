import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Multi-select option set',
    lead: 'A drop-down for any number of values from a fixed list, such as tags or days.',
    iconName: 'MultiSelect',
    imports: "import { MultiSelectOptionSet } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'theming'],
    sections: [
        {
            title: 'Pick several options',
            text: 'The user ticks as many options as they like; you get the number of each one.',
            example: 'basics',
            suggestions: ['Start with English only', 'Pay $60 for each language'],
            demo: {
                steps: [
                    { say: 'Sofia passes her French exam. Open her languages.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 900 },
                    { say: 'Tick French: the list stays open for the next one.', do: 'click', target: 'text:French', pause: 1200 },
                    { say: 'Japanese too: type J, and Enter ticks what it finds.', do: 'type', text: 'J', pause: 700 },
                    { say: 'Japanese too: type J, and Enter ticks what it finds.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Close the list: four languages, and a bonus of $120.', do: 'press', text: 'Escape', pause: 2400 },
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
                    { say: 'The chef swaps in chickpea flour, so the curry is gluten-free now.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1200 },
                    { say: 'Tick Gluten-free: the option keeps its colour in the list.', do: 'click', target: 'text:Gluten-free', pause: 1000 },
                    { say: 'Close the list: a new orange pill joins the others.', do: 'press', text: 'Escape', pause: 600 },
                    { say: 'Close the list: a new orange pill joins the others.', do: 'show', target: '.talxis__multiSelectOptionSet__colorfulOptions', pause: 2200 },
                ],
            },
        },
        {
            title: 'Rules on the picks',
            text: 'Check the picks your way, and the field shows your message until they are right.',
            example: 'validation',
            suggestions: ['Require exactly two days', 'Refuse Monday: the farm is closed'],
            demo: {
                steps: [
                    { say: 'The farm comes three days a week at most, and four are ticked. Open the days.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1400 },
                    { say: 'Untick Friday: your rule passes and the message goes.', do: 'click', target: 'text:Friday', pause: 1600 },
                    { say: 'Close the list: Monday to Wednesday, for $54 a week.', do: 'press', text: 'Escape', pause: 2200 },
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
                    { say: 'The pop-up store opens on weekdays for the winter. Open the days.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1400 },
                    { say: 'Your Weekdays button sits under the options. One click swaps all seven.', do: 'click', target: 'text:Weekdays', pause: 1800 },
                    { say: 'Close the list: Monday to Friday, 40 hours to staff.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
        },
    ],
}
