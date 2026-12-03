import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Date and time',
    lead: 'An input for a date, or a date and a time. The user types it in their own date format or picks it from a calendar, and you get a `Date` back.',
    iconName: 'Calendar',
    imports: "import { DateTime } from '@talxis/base-controls'",
    knowledge: ['form', 'setup', 'localization'],
    usedIn: ['Store openings', 'Account form'],
    sections: [
        {
            title: 'A date',
            text: 'Hand the date in as `value.raw` with `Format: \'DateOnly\'`. The field reports a `Date` to `onNotifyOutputChanged` when the user picks a day or leaves the field.',
            example: 'date',
            suggestions: ['Add a button that clears the date', 'Start with no date'],
        },
        {
            title: 'A date and a time',
            text: 'With `Format: \'DateAndTime\'` the calendar also asks for a time, and the input shows both.',
            example: 'date-time',
            suggestions: ['Write the reported time as 9:30 AM'],
        },
        {
            title: 'Days the user cannot pick',
            text: '`RestrictedDaysOfWeek` and `RestrictedDates` take JSON arrays. Those days are greyed out in the calendar, and the user can only pick, not type.',
            example: 'restricted',
            suggestions: ['Also block Fridays', 'Add 25 December as a holiday'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported date and hand back `errorMessage`; here the end is required and cannot come before the start. Text that is not a date puts the last date back.',
            example: 'validation',
            suggestions: ['Let the user pick the start date as well', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. The calendar button goes away.',
            example: 'read-only',
        },
        {
            title: 'A booking window',
            text: 'The field draws a Fluent date picker. `onOverrideComponentProps` hands you its props; spread them and set `minDate` and `maxDate`. Typing skips those bounds, so `allowTextInput: false` makes the user pick from the calendar.',
            example: 'customise',
            suggestions: ['Make the window 30 days', 'Start the week on Monday with `firstDayOfWeek`'],
        },
    ],
}
