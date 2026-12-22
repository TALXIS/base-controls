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
            suggestions: ['Start with English only', 'List the chosen languages under the field'],
            demo: {
                steps: [
                    { say: 'Sofia passes her French exam. Open her languages.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 900 },
                    { say: 'Tick French: the list stays open for the next one.', do: 'click', target: 'text:French', pause: 1200 },
                    { say: 'Japanese too: type J, and Enter ticks what it finds.', do: 'type', text: 'J', pause: 700 },
                    { say: 'Japanese too: type J, and Enter ticks what it finds.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Close the list: four languages, in the order of the list.', do: 'press', text: 'Escape', pause: 2400 },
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
            text: 'Check the picks and hand back an error message; here three days at most.',
            example: 'validation',
            suggestions: ['Require exactly two days', 'Refuse Monday: the farm is closed'],
            demo: {
                steps: [
                    { say: 'The farm delivers three days a week at most, and four are ticked.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 1400 },
                    { say: 'Untick Friday: your rule passes and the message goes.', do: 'click', target: 'text:Friday', pause: 1600 },
                    { say: 'Close the list: Monday to Wednesday it is.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
        },
        {
            title: 'Read only',
            text: 'A locked field still shows every pick, but its list does not open.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'An audited supplier is locked: click, and no list opens.', do: 'click', target: '.ms-ComboBox', pause: 1400 },
                    { say: 'The organic audit passed. Unlock the supplier.', do: 'click', target: '.ms-Toggle button', pause: 800 },
                    { say: 'Now the list opens. Tick Organic.', do: 'click', target: '[data-icon-name="ChevronDown"]', pause: 800 },
                    { say: 'Now the list opens. Tick Organic.', do: 'click', target: 'text:Organic', pause: 1000 },
                    { say: 'Close the list and lock it again: three certificates, read only.', do: 'press', text: 'Escape', pause: 300 },
                    { say: 'Close the list and lock it again: three certificates, read only.', do: 'click', target: '.ms-Toggle button', pause: 2200 },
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
                    { say: 'Close the list: Monday to Friday.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
        },
    ],
}
