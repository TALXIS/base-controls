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
                highlights: [{ target: 'input[value="16/03/2026"]', label: 'UK: day first' }, { target: 'input[value="3/16/2026"]', label: 'US: month first' }],
                steps: [
                    { say: 'One opening date, written two ways.', do: 'show', target: 'input[value="16/03/2026"]' },
                    { say: 'The London manager types 1/4/2026: the first of April.', do: 'click', target: 'input[value="16/03/2026"]', pause: 300 },
                    { say: 'The London manager types 1/4/2026: the first of April.', do: 'type', text: '1/4/2026', pause: 400 },
                    { say: 'New York reads it as 4/1/2026, the same day.', do: 'click', target: 'input[value="3/16/2026"]', pause: 2500 },
                ],
            },
            suggestions: ['Add a manager in Prague', 'Start with no date'],
        },
        {
            title: 'A date and a time',
            text: 'The calendar asks for a time as well, and the input shows both.',
            example: 'date-time',
            demo: {
                highlights: [{ target: '[data-icon-name="Calendar"]', label: 'Calendar with a time' }],
                steps: [
                    { say: 'Open the calendar.', do: 'click', target: '[data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Pick the 18th: the time stays 9:30.', do: 'click', target: 'text:18', pause: 1500 },
                    { say: 'The time box below the days sets the hour.', do: 'show', target: '.ms-Callout .ms-ComboBox', pause: 2000 },
                ],
            },
            suggestions: ['Write the time as 9:30 AM in the card'],
        },
        {
            title: 'Days you rule out',
            text: 'Week days and dates you rule out are greyed out in the calendar.',
            example: 'restricted',
            demo: {
                highlights: [{ target: '[data-icon-name="Calendar"]', label: 'Weekends and holidays off' }],
                steps: [
                    { say: 'Open the calendar.', do: 'click', target: '[data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Weekends and Easter are greyed out.', do: 'show', target: 'text:6', pause: 1500 },
                    { say: 'Try Saturday the 11th: nothing happens.', do: 'click', target: 'text:11', pause: 1500 },
                    { say: 'Tuesday the 7th is open: it is taken.', do: 'click', target: 'text:7', pause: 2200 },
                ],
            },
            suggestions: ['Also block Fridays', 'Add 25 December as a holiday'],
        },
        {
            title: 'Validation messages',
            text: 'Check the date your way, such as an end after the start, and show your message.',
            example: 'validation',
            demo: {
                highlights: [{ target: 'text:The phase cannot end before it starts.', label: 'Your rule, your message' }],
                steps: [
                    { say: 'The phase ends before it starts, so your rule refuses it.', do: 'show', target: 'text:The phase cannot end before it starts.' },
                    { say: 'Type a later end.', do: 'click', target: 'input[aria-invalid="true"]', pause: 300 },
                    { say: 'Type a later end.', do: 'type', text: '3/20/2026', pause: 400 },
                    { say: 'Leave the field: the message goes and the length shows.', do: 'click', target: 'input[value="3/2/2026"]', pause: 2500 },
                ],
            },
            suggestions: ['Make the phase at most 30 days', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'A read-only date drops its calendar button and keeps the user\'s format.',
            example: 'read-only',
            demo: {
                highlights: [{ target: 'input[value="1/12/2026 2:05 PM"]', label: 'No calendar: locked' }],
            },
        },
        {
            title: 'A booking window',
            text: 'Change the date picker the field draws: here only the next 14 days can be picked.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-icon-name="Calendar"]', label: 'Only the next 14 days' }],
                steps: [
                    { say: 'Open the calendar.', do: 'click', target: '[data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Days before today and after the window are greyed out.', do: 'show', target: '.ms-Callout', pause: 2500 },
                ],
            },
            suggestions: ['Make the window 30 days', 'Start the week on Monday with `firstDayOfWeek`'],
        },
    ],
}
