import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Languages',
    lead: 'Every word a control draws can be translated or reworded, and dates and money follow the user\'s culture.',
    iconName: 'LocaleLanguage',
    imports: "import { CZECH_LABELS, LabelsProvider, PcfContextProvider } from '@talxis/base-controls'",
    knowledge: ['localization', 'setup'],
    sections: [
        {
            title: 'Switch the language',
            text: 'Czech, Polish, Hungarian and Swedish ship with the library, with dates and money in each culture.',
            example: 'switch',
            demo: {
                highlights: [{ target: '[role=radiogroup]', label: 'Pick a language' }, { target: 'cell:ORD-3103/total', label: 'Money in the culture' }],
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
            text: 'Fields translate too: the calendar, yes and no, and what a save says when something is missing.',
            example: 'form',
            demo: {
                highlights: [{ target: 'text:Uložit', label: 'Save, in Czech' }, { target: 'text:125 000,00 Kč', label: 'Czech crowns' }],
                steps: [
                    { say: 'The form is in Czech, and Telefon is required.', do: 'show', target: 'text:Telefon' },
                    { say: 'Press Uložit to save without a phone number.', do: 'click', target: 'text:Uložit', pause: 2400 },
                    { say: 'The form says what is missing, in Czech.', do: 'show', target: 'text:Telefon', pause: 2000 },
                ],
            },
            suggestions: ['Translate the form into German', 'Add a Website field with a Czech label'],
        },
        {
            title: 'Your own wording',
            text: 'Reword just the labels you want, such as the search hint, and keep the rest.',
            example: 'wording',
            demo: {
                highlights: [{ target: 'input', label: 'Your search hint' }, { target: 'text:Reload', label: 'Refresh, renamed' }],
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
