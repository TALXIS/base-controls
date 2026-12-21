import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Languages',
    lead: 'Translate or reword every word a control draws, with dates and money in the user\'s culture.',
    iconName: 'LocaleLanguage',
    imports: "import { App, CZECH_LABELS, LabelsProvider } from '@talxis/base-controls'",
    knowledge: ['localization', 'setup'],
    sections: [
        {
            title: 'Switch the language',
            text: 'Czech, Polish, Hungarian and Swedish ship with the library, with dates and money in each culture.',
            example: 'switch',
            demo: {
                highlights: [{ target: 'cell:ORD-3103/total', label: 'Euros in the user\'s format' }],
                steps: [
                    { say: 'Pick Magyar: words, dates and euros turn Hungarian.', do: 'click', target: 'text:Magyar', pause: 2600 },
                    { say: 'Svenska writes dates as year, month and day.', do: 'click', target: 'text:Svenska', pause: 2600 },
                    { say: 'English puts the euro sign first.', do: 'click', target: 'text:English', pause: 2600 },
                ],
            },
            suggestions: ['Start in the language the browser asks for', 'Remember the chosen language for the next visit'],
        },
        {
            title: 'Forms speak it too',
            text: 'App with a Czech culture and labels: fields and the form speak Czech, dates included.',
            example: 'form',
            demo: {
                steps: [
                    { say: 'Switch Aktivní off: Ano becomes Ne, and the form says Neuložené změny.', do: 'click', target: '[role=switch]', pause: 2600 },
                    { say: 'Press Uložit: it saves and says Uloženo!', do: 'click', target: 'text:Uložit', pause: 2600 },
                ],
            },
            suggestions: ['Translate the form into German', 'Add a Website field with a Czech label'],
        },
        {
            title: 'Your own wording',
            text: 'Reword just the labels you want, such as the search hint, and keep the rest.',
            example: 'wording',
            demo: {
                highlights: [{ target: 'text:Reload', label: 'Refresh, renamed' }],
                steps: [
                    { say: 'Every word here is yours. Open the Product column.', do: 'click', target: 'header:name', pause: 1400 },
                    { say: 'Pick Z first: the Sencha tea leads now.', do: 'click', target: 'text:Z first', pause: 2000 },
                    { say: 'Your hint sits in the search box. Look for matcha.', do: 'click', target: 'input', pause: 300 },
                    { say: 'Your hint sits in the search box. Look for matcha.', do: 'type', text: 'matcha', pause: 300 },
                    { say: 'None on the shelf, and the empty grid says so your way.', do: 'press', text: 'Enter', pause: 2600 },
                ],
            },
            suggestions: ['Rename Reload to Refresh products', 'Say "Nothing here yet." when the list is empty'],
        },
    ],
}
