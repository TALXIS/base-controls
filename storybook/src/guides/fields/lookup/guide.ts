import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Lookup',
    lead: 'A search box for picking a record from another table, such as the account of an order or the attendees of a meeting. You decide where the records come from, and you get references to them back.',
    iconName: 'Search',
    imports: "import { Lookup } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    sections: [
        {
            title: 'Pick a record',
            text: '`onSearch` gets the tables and the text the user typed, and returns the records that match. The field reports the picked record as `{ entityType, id, name }` in an array. Outside Dataverse the lookup reads table names from `window.Xrm`, so `records.ts` describes them.',
            example: 'basics',
            suggestions: ['Only find accounts whose name starts with what the user typed', 'Show at most three results'],
        },
        {
            title: 'Records from more than one table',
            text: 'List several `Targets`. The user can search them all or one at a time, and `onSearch` gets the tables they chose.',
            example: 'tables',
            suggestions: ['Add a Lead table'],
        },
        {
            title: 'Several records',
            text: '`MultipleEnabled` lets the user pick any number of records. Each one shows as a pill they can remove.',
            example: 'multiple',
            suggestions: ['Allow accounts as attendees too'],
        },
        {
            title: 'Open and create records your way',
            text: 'Clicking a picked record and the New record button both call `context.navigation.openForm`. Hand the field a context whose `openForm` opens your own form; the records it returns in `savedEntityReference` are picked.',
            example: 'navigation',
            suggestions: ['Ask for the new account\'s name with window.prompt'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported records and hand back `errorMessage`; here an account is required.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. The record still shows, but the user cannot search or remove it.',
            example: 'read-only',
        },
        {
            title: 'Change the picker underneath',
            text: 'The field draws a Fluent tag picker. `onOverrideComponentProps` hands you its props; spread them and change some, here the hint in the search box, an icon on the picked record and the text when nothing matches.',
            example: 'customise',
            suggestions: ['Give the picked record a light blue background with `itemBackgroundColor`', 'Use the Contact icon on the search button too'],
        },
    ],
}
