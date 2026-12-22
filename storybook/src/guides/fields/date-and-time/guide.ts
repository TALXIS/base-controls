import dayjs from 'dayjs'
import type { IGuideDefinition } from '../../guide'

const FIRST_OF_APRIL = dayjs().add(1, 'year').month(3).date(1)
//the example ends a week before it starts, in the next month
const LATER_END = dayjs().add(1, 'month').startOf('month').date(25)

//both days are in this week, so the calendar shows them whatever the date
const MONDAY = dayjs().day(1)
const FREE_EVENING = dayjs().day() === 1 ? dayjs().add(1, 'day') : dayjs()

const getDayTarget = (day: dayjs.Dayjs) => `.ms-Callout button[aria-label="${day.format('D, MMMM, YYYY')}"]`

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Date and time',
    lead: 'A date, or a date and time, typed in the user\'s format or picked from a calendar.',
    iconName: 'Calendar',
    imports: "import { DateTime } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app', 'localization'],
    usedIn: ['Store openings', 'Customer orders'],
    sections: [
        {
            title: 'In the user\'s format',
            text: 'Each user types and reads dates their own way; you always get the same `Date`.',
            example: 'date',
            demo: {
                steps: [
                    { say: `The opening moves. London types ${FIRST_OF_APRIL.format('D/M/YYYY')}: the first of April.`, do: 'click', target: '[data-id="cell-en-GB"] input', pause: 300 },
                    { say: `The opening moves. London types ${FIRST_OF_APRIL.format('D/M/YYYY')}: the first of April.`, do: 'press', text: 'Escape', pause: 200 },
                    { say: `The opening moves. London types ${FIRST_OF_APRIL.format('D/M/YYYY')}: the first of April.`, do: 'type', text: FIRST_OF_APRIL.format('D/M/YYYY'), pause: 600 },
                    { say: 'New York reads 4/1, not 1/4, and Prague 1. 4.: nobody opens in January.', do: 'click', target: '[data-id="cell-cs-CZ"] input', pause: 200 },
                    { say: 'New York reads 4/1, not 1/4, and Prague 1. 4.: nobody opens in January.', do: 'press', text: 'Escape', pause: 3200 },
                ],
            },
            suggestions: ['Add a manager in Berlin', 'Start with no date'],
        },
        {
            title: 'A date and a time',
            text: 'The calendar asks for a time as well, and the input shows both.',
            example: 'date-time',
            demo: {
                steps: [
                    { say: 'The kick-off moves to the afternoon of the 18th. Open the calendar.', do: 'click', target: '[data-id="cell-starts"] .ms-Button [data-icon-name="Calendar"]', pause: 1000 },
                    { say: 'Pick the 18th.', do: 'click', target: 'text:18', pause: 1000 },
                    { say: 'Type the new time under the days.', do: 'click', target: '.ms-Callout .ms-ComboBox input', pause: 300 },
                    { say: 'Type the new time under the days.', do: 'type', text: '2:00 PM', pause: 400 },
                    { say: 'Type the new time under the days.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Close the calendar: the 18th at 2:00 PM, and it ends at 4:00 PM.', do: 'press', text: 'Escape', pause: 2800 },
                ],
            },
            suggestions: ['Show how many days are left until the kick-off'],
        },
        {
            title: 'Only the days you allow',
            text: 'Set a first and a last day, and rule out week days and dates.',
            example: 'allowed-days',
            demo: {
                steps: [
                    { say: 'The restaurant takes bookings two weeks ahead and closes on Mondays.', do: 'click', target: '[data-id="cell-evening"] .ms-Button [data-icon-name="Calendar"]', pause: 2200 },
                    { say: 'Mondays are grey: click one, and nothing happens.', do: 'click', target: getDayTarget(MONDAY), pause: 1600 },
                    { say: 'Pick the first free evening: the table is booked.', do: 'click', target: getDayTarget(FREE_EVENING), pause: 2500 },
                ],
            },
            suggestions: ['Take bookings 30 days ahead', 'Close on Sundays as well', 'Start the week on Monday with `firstDayOfWeek`'],
        },
        {
            title: 'Dates that must fit together',
            text: 'Check one date against another, and the field shows your message.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'The work ends before it starts, so your rule refuses it. Type a later end.', do: 'click', target: '[data-id="cell-end"] input', pause: 300 },
                    { say: 'The work ends before it starts, so your rule refuses it. Type a later end.', do: 'press', text: 'Escape', pause: 200 },
                    { say: 'The work ends before it starts, so your rule refuses it. Type a later end.', do: 'type', text: LATER_END.format('M/D/YYYY'), pause: 400 },
                    { say: 'Leave the field: the message goes, and the work takes 14 days.', do: 'click', target: '[data-id="cell-start"] input', pause: 200 },
                    { say: 'Leave the field: the message goes, and the work takes 14 days.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Allow at most 30 days', 'Refuse a start in the past'],
        },
    ],
}
