import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Languages',
    lead: 'Translate or reword every word a control draws, with dates and money in the user\'s culture.',
    iconName: 'LocaleLanguage',
    imports: "import { App, CZECH_LABELS, LabelsProvider } from '@talxis/frontend'",
    knowledge: ['localization', 'app'],
    sections: [
        {
            title: 'Switch the language',
            text: 'Czech, Polish, Hungarian and Swedish ship with the library, with dates and money in each culture.',
            example: 'switch',
            demo: {
                steps: [
                    { say: 'You sell to cafés all over Europe. Budapest gets Hungarian…', do: 'click', target: 'text:Magyar', pause: 2200 },
                    { say: '…down to the calendar, and its week starts on Monday.', do: 'click', target: '[data-id="cell-day"] input', pause: 2400 },
                    { say: '…down to the calendar, and its week starts on Monday.', do: 'press', text: 'Escape', pause: 300 },
                    { say: 'Stockholm writes dates as year, month and day, and prices with a comma.', do: 'click', target: 'text:Svenska', pause: 2600 },
                    { say: 'In English the euro sign comes first.', do: 'click', target: 'text:English', pause: 2600 },
                ],
            },
            suggestions: ['Start in the language the browser asks for', 'Remember the chosen language for the next visit'],
        },
        {
            title: 'Your own wording',
            text: 'Reword just the labels you want, such as the search hint, and keep the rest.',
            example: 'wording',
            demo: {
                steps: [
                    { say: 'Out of the box the list says Refresh and Search records.', do: 'click', target: '[role=switch]', pause: 2400 },
                    { say: 'You run a coffee shop, so it can talk like one.', do: 'click', target: '[role=switch]', pause: 2200 },
                    { say: 'Look for matcha…', do: 'click', target: '[placeholder^="Find"]', pause: 300 },
                    { say: 'Look for matcha…', do: 'type', text: 'matcha', pause: 300 },
                    { say: '…and even the empty list says it your way.', do: 'press', text: 'Enter', pause: 2800 },
                ],
            },
            suggestions: ['Rename Check the shelf to Reload', 'Say "Nothing here yet." when the list is empty'],
        },
        {
            title: 'Texts of your own components',
            text: 'Your components use the same labels, with values and plurals in any language.',
            example: 'own',
            demo: {
                steps: [
                    { say: 'This basket is your own component. Add a coffee: 1 coffee, 2 coffees.', do: 'click', target: '#add', pause: 1800 },
                    { say: 'French is easy: un café, deux cafés.', do: 'click', target: 'text:Français', pause: 2000 },
                    { say: 'Polish has a harder rule: 2 kawy…', do: 'click', target: 'text:Polski', pause: 1800 },
                    { say: '…but 5 kaw. The rule is part of the text, so your code never changes.', do: 'click', target: '#add', pause: 500 },
                    { say: '…but 5 kaw. The rule is part of the text, so your code never changes.', do: 'click', target: '#add', pause: 500 },
                    { say: '…but 5 kaw. The rule is part of the text, so your code never changes.', do: 'click', target: '#add', pause: 2800 },
                ],
            },
            suggestions: ['Add German', 'Say "Your basket is empty." when there is no coffee in it'],
        },
    ],
}
