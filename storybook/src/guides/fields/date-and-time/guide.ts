import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Date and time',
    lead: 'A date, or a date and time, typed in the user\'s format or picked from a calendar.',
    iconName: 'Calendar',
    imports: "import { DateTime } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app', 'localization'],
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
                highlights: [{ target: '[data-id="cell-starts"] .ms-Button [data-icon-name="Calendar"]', label: 'Calendar with a time' }],
                steps: [
                    { say: 'The kick-off moves to the afternoon of the 18th. Open the calendar.', do: 'click', target: '[data-id="cell-starts"] .ms-Button [data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Pick the 18th: the time stays at 9:30 for now.', do: 'click', target: 'text:18', pause: 1500 },
                    { say: 'Type the new time under the days.', do: 'click', target: '.ms-Callout .ms-ComboBox input', pause: 300 },
                    { say: 'Type the new time under the days.', do: 'type', text: '2:00 PM', pause: 400 },
                    { say: 'Type the new time under the days.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Close the calendar: one value, the 18th at 2:00 PM.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Write the time as 9:30 AM in the card'],
        },
        {
            title: 'Days you rule out',
            text: 'Week days and dates you rule out are greyed out in the calendar.',
            example: 'restricted',
            demo: {
                highlights: [{ target: '[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]', label: 'Weekends and holidays off' }],
                steps: [
                    { say: 'The flour arrives after Easter. Open the calendar.', do: 'click', target: '[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]', pause: 1600 },
                    { say: 'Easter Monday is a bank holiday: click it, and nothing happens.', do: 'click', target: 'text:6', pause: 1600 },
                    { say: 'Tuesday the 7th is a working day: it is taken.', do: 'click', target: 'text:7', pause: 2500 },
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
            suggestions: ['Make the phase at most 30 days', 'Refuse a start in the past'],
        },
        {
            title: 'Read only',
            text: 'A read-only date drops its calendar button and keeps the user\'s format.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'Order 1042 is dispatched, so its delivery date is locked: no calendar button.', do: 'show', target: '[data-id="cell-delivery"] input', pause: 1800 },
                    { say: 'The customer will be away on the 5th. Undo the dispatch: the button is back.', do: 'click', target: '[data-id="cell-dispatched"] button', pause: 1200 },
                    { say: 'Open the calendar and move the delivery to the 6th.', do: 'click', target: '[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]', pause: 1200 },
                    { say: 'Open the calendar and move the delivery to the 6th.', do: 'click', target: 'text:6', pause: 1200 },
                    { say: 'Dispatch it again: locked on the 6th, still in the user\'s format.', do: 'click', target: '[data-id="cell-dispatched"] button', pause: 2400 },
                ],
            },
            suggestions: ['Lock the delivery date once it has passed'],
        },
        {
            title: 'A booking window',
            text: 'Change the date picker the field draws: here only the next 14 days can be picked.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-id="cell-date"] .ms-Button [data-icon-name="Calendar"]', label: 'Only the next 14 days' }],
                steps: [
                    { say: 'Book a table for four. The calendar offers only the next 14 days.', do: 'click', target: '[data-id="cell-date"] .ms-Button [data-icon-name="Calendar"]', pause: 1800 },
                    { say: 'A greyed-out day is outside the window: click one, and nothing happens.', do: 'click', target: '.ms-Callout button[class*=dayButton][disabled]', pause: 1600 },
                    { say: 'Tonight is free: pick today, and the calendar closes on it.', do: 'click', target: '.ms-Callout .ms-CalendarDay-dayIsToday', pause: 2500 },
                ],
            },
            suggestions: ['Make the window 30 days', 'Start the week on Monday with `firstDayOfWeek`'],
        },
    ],
}
