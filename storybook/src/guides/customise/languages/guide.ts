import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Languages',
    lead: 'Translate or reword every word a control draws, with dates and money in the user\'s culture.',
    iconName: 'LocaleLanguage',
    imports: "import { CZECH_LABELS, LabelsProvider, PcfContextProvider } from '@talxis/base-controls'",
    knowledge: ['localization', 'setup'],
    sections: [
        {
            title: 'Switch the language',
            text: 'Czech, Polish, Hungarian and Swedish ship with the library, with dates and money in each culture.',
            example: 'switch',
            demo: {
                highlights: [{ target: 'cell:ORD-3103/total', label: 'Euros in the user\'s format' }],
                steps: [
                    { say: 'The orders are in Czech: commands, search, views and paging.', do: 'show', target: 'cell:ORD-3103/total' },
                    { say: 'Pick Magyar: every word turns Hungarian.', do: 'click', target: 'text:Magyar', pause: 2200 },
                    { say: 'Dates and euros are now written the Hungarian way.', do: 'show', target: 'cell:ORD-3103/orderdate', pause: 1800 },
                    { say: 'Svenska writes dates as year, month and day.', do: 'click', target: 'text:Svenska', pause: 2200 },
                    { say: 'English puts the euro sign first.', do: 'click', target: 'text:English', pause: 2200 },
                ],
            },
            suggestions: ['Start in the language the browser asks for', 'Remember the chosen language for the next visit'],
        },
        {
            title: 'Forms speak it too',
            text: 'Field controls and the form translate too: yes and no, dates, and what a save says.',
            example: 'form',
            demo: {
                steps: [
                    { say: 'Switch Aktivní off: Ano becomes Ne.', do: 'click', target: '[role=switch]', pause: 1200 },
                    { say: 'The form marks the change, in Czech.', do: 'show', target: 'text:Neuložené změny', pause: 1500 },
                    { say: 'Press Uložit: it saves and says so.', do: 'click', target: 'text:Uložit', pause: 2200 },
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
                    { say: 'The search box and Reload use your words.', do: 'show', target: 'input' },
                    { say: 'Search for something that is not there…', do: 'click', target: 'input', pause: 300 },
                    { say: 'Search for something that is not there…', do: 'type', text: 'zzz', pause: 300 },
                    { say: 'Search for something that is not there…', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The empty list speaks your words too.', do: 'show', target: 'text:Nothing on the shelf by that name.', pause: 2200 },
                ],
            },
            suggestions: ['Rename Reload to Refresh products', 'Say "Nothing here yet." when the list is empty'],
        },
    ],
}
