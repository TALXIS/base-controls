import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Languages',
    lead: 'Every word a control draws, from its buttons and menus to what it says when a search finds nothing, is a label you can translate or reword. Czech, Polish, Hungarian and Swedish come with the library. Wrap your app in a `LabelsProvider` with the labels you want, and dates and numbers follow the user\'s own culture.',
    iconName: 'LocaleLanguage',
    imports: "import { CZECH_LABELS, LabelsProvider, PcfContextProvider } from '@talxis/base-controls'",
    knowledge: ['localization', 'setup'],
    sections: [
        {
            title: 'The whole app in Czech',
            text: '`LabelsProvider` with `CZECH_LABELS` translates every control inside it, and `PcfContextProvider` with a Czech culture writes dates and numbers the Czech way. Column, view and status names are your data, so they are written in Czech where they are defined. Open a column\'s menu, the views or Edit columns.',
            example: 'czech',
            suggestions: ['Translate the app into German', 'Add a Budget column in Czech crowns'],
        },
        {
            title: 'Your own wording',
            text: 'Pass only the labels you want to change; the rest keep their English. Search for "zzz" to see the empty list\'s words, and open the Store column\'s menu to see the sort commands.',
            example: 'wording',
            suggestions: ['Rename Reload to Refresh stores', 'Say "Nothing here yet." when the list is empty'],
        },
        {
            title: 'Switch the language while it runs',
            text: 'Hand the provider other labels and the PCF context another culture. A control keeps the words it has already drawn, so give it a new `key` to draw it again in the new language. Pick Magyar, then English again: the commands, the search box, the column menus, the paging and the dates follow.',
            example: 'switch',
            suggestions: ['Start in the language the browser asks for', 'Remember the chosen language for the next visit'],
        },
    ],
}
