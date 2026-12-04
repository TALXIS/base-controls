import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Date and time',
    lead: 'A date, or a date and time, typed in the user\'s format or picked from a calendar.',
    iconName: 'Calendar',
    imports: "import { DateTime } from '@talxis/base-controls'",
    knowledge: ['form', 'setup', 'localization'],
    usedIn: ['Store openings', 'Account form'],
    sections: [
        {
            title: 'In the user\'s format',
            text: 'Each user types and reads dates their own way; you always get the same `Date`.',
            example: 'date',
            demo: {
                steps: [
                    { say: 'The London manager types 1/4/2026: the first of April.', do: 'click', target: '[data-id="cell-en-GB"] input', pause: 300 },
                    { say: 'The London manager types 1/4/2026: the first of April.', do: 'press', text: 'Escape', pause: 200 },
                    { say: 'The London manager types 1/4/2026: the first of April.', do: 'type', text: '1/4/2026', pause: 600 },
                    { say: 'New York reads 4/1/2026 and Prague 1. 4. 2026: the same day.', do: 'click', target: '[data-id="cell-cs-CZ"] input', pause: 200 },
                    { say: 'New York reads 4/1/2026 and Prague 1. 4. 2026: the same day.', do: 'press', text: 'Escape', pause: 3000 },
                ],
            },
            suggestions: ['Add a manager in Berlin', 'Start with no date'],
        },
        {
            title: 'A date and a time',
            text: 'The calendar asks for a time as well, and the input shows both.',
            example: 'date-time',
            demo: {
                highlights: [{ target: '[data-id="cell-starts"] [data-icon-name="Calendar"]', label: 'Calendar with a time' }],
                steps: [
                    { say: 'Open the calendar.', do: 'click', target: '[data-id="cell-starts"] [data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Pick the 18th: the time stays 9:30.', do: 'click', target: 'text:18', pause: 1500 },
                    { say: 'Set the time to 2:00 PM.', do: 'click', target: '.ms-Callout .ms-ComboBox input', pause: 300 },
                    { say: 'Set the time to 2:00 PM.', do: 'type', text: '2:00 PM', pause: 400 },
                    { say: 'Set the time to 2:00 PM.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Close the calendar: the field holds the 18th at 2:00 PM.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Write the time as 9:30 AM in the card'],
        },
        {
            title: 'Days you rule out',
            text: 'Week days and dates you rule out are greyed out in the calendar.',
            example: 'restricted',
            demo: {
                highlights: [{ target: '[data-id="cell-delivery"] [data-icon-name="Calendar"]', label: 'Weekends and holidays off' }],
                steps: [
                    { say: 'Open the calendar: weekends and Easter are greyed out.', do: 'click', target: '[data-id="cell-delivery"] [data-icon-name="Calendar"]', pause: 2000 },
                    { say: 'Try Saturday the 11th: nothing happens.', do: 'click', target: 'text:11', pause: 1500 },
                    { say: 'Tuesday the 7th is open: it is taken.', do: 'click', target: 'text:7', pause: 2500 },
                ],
            },
            suggestions: ['Also block Fridays', 'Add 25 December as a holiday'],
        },
        {
            title: 'Validation messages',
            text: 'Check the date your way, such as an end after the start, and show your message.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'It ends before it starts, so your rule refuses it. Type a later end.', do: 'click', target: '[data-id="cell-end"] input', pause: 300 },
                    { say: 'It ends before it starts, so your rule refuses it. Type a later end.', do: 'press', text: 'Escape', pause: 200 },
                    { say: 'It ends before it starts, so your rule refuses it. Type a later end.', do: 'type', text: '3/20/2026', pause: 400 },
                    { say: 'Leave the field: the message goes and the length shows.', do: 'click', target: '[data-id="cell-start"] input', pause: 200 },
                    { say: 'Leave the field: the message goes and the length shows.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Make the phase at most 30 days', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'A read-only date drops its calendar button and keeps the user\'s format.',
            example: 'read-only',
        },
        {
            title: 'A booking window',
            text: 'Change the date picker the field draws: here only the next 14 days can be picked.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-id="cell-date"] [data-icon-name="Calendar"]', label: 'Only the next 14 days' }],
                steps: [
                    { say: 'Open the calendar: only the next two weeks can be picked.', do: 'click', target: '[data-id="cell-date"] [data-icon-name="Calendar"]', pause: 3500 },
                ],
            },
            suggestions: ['Make the window 30 days', 'Start the week on Monday with `firstDayOfWeek`'],
        },
    ],
}
