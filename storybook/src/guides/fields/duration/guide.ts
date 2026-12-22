import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Duration',
    lead: 'How long something takes, typed in words such as 2 hours, and handed back in minutes.',
    iconName: 'Timer',
    imports: "import { Duration } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'localization'],
    sections: [
        {
            title: 'Typed in words',
            text: 'The user types 2 hours or 45 minutes, or picks from a list; you get minutes.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'The demo runs long: type 2 hours.', do: 'click', target: '[data-id="cell-demo"] input', pause: 300 },
                    { say: 'The demo runs long: type 2 hours.', do: 'type', text: ' 2 hours', pause: 400 },
                    { say: 'The demo runs long: type 2 hours.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Leave the field: 120 minutes, and the total follows.', do: 'click', target: '[data-id="cell-welcome"] input', pause: 200 },
                    { say: 'Leave the field: 120 minutes, and the total follows.', do: 'press', text: 'Escape', pause: 2200 },
                    { say: 'Minutes work too: 45 min.', do: 'click', target: '[data-id="cell-questions"] input', pause: 300 },
                    { say: 'Minutes work too: 45 min.', do: 'type', text: ' 45 min', pause: 400 },
                    { say: 'Minutes work too: 45 min.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'The total is now 3 hours.', do: 'click', target: '[data-id="cell-welcome"] input', pause: 200 },
                    { say: 'The total is now 3 hours.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Start with no duration', 'Add a lunch break to the agenda'],
        },
        {
            title: 'Working days',
            text: 'Tell the field how many hours make a day, and 3 days means three working days.',
            example: 'working-days',
            demo: {
                steps: [
                    { say: 'Plan five working days.', do: 'click', target: '[data-id="cell-working-days"] input', pause: 300 },
                    { say: 'Plan five working days.', do: 'type', text: ' 5 days', pause: 400 },
                    { say: 'Plan five working days.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Leave the field: 2400 minutes, under two 24-hour days.', do: 'click', target: '[data-id="cell-calendar-days"] input', pause: 200 },
                    { say: 'Leave the field: 2400 minutes, under two 24-hour days.', do: 'press', text: 'Escape', pause: 2800 },
                ],
            },
            suggestions: ['Make a working day 7.5 hours'],
        },
        {
            title: 'Your own choices',
            text: 'Offer your own list of lengths; the user can still type any other.',
            example: 'presets',
            demo: {
                highlights: [{ target: '[data-id="cell-treatment"] .ms-ComboBox button', label: 'Your slot lengths' }],
                steps: [
                    { say: 'A first visit needs a full hour of treatment. Open your slot lengths.', do: 'click', target: '[data-id="cell-treatment"] .ms-ComboBox button', pause: 1200 },
                    { say: 'Pick 1 hour: the visit now runs to 10:15.', do: 'click', target: 'text:1 hour', pause: 2000 },
                    { say: 'The exercises take 20 minutes, which is not on the list. Type it.', do: 'click', target: '[data-id="cell-exercises"] input', pause: 300 },
                    { say: 'The exercises take 20 minutes, which is not on the list. Type it.', do: 'type', text: ' 20 minutes', pause: 600 },
                    { say: 'Leave the field: it counts like any choice, and the visit ends at 10:20.', do: 'click', target: '[data-id="cell-treatment"] input', pause: 200 },
                    { say: 'Leave the field: it counts like any choice, and the visit ends at 10:20.', do: 'press', text: 'Escape', pause: 2600 },
                ],
            },
            suggestions: ['Offer slots from 10 minutes to 1 hour in steps of 10'],
        },
        {
            title: 'Validation messages',
            text: 'Check the minutes against your limits and the field shows your message.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'Five hours is over your limit. Make it three and a half.', do: 'click', target: '[data-id="cell-length"] input', pause: 300 },
                    { say: 'Five hours is over your limit. Make it three and a half.', do: 'type', text: ' 3.5 hours', pause: 400 },
                    { say: 'Five hours is over your limit. Make it three and a half.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Leave the field: your message goes away.', do: 'click', target: '[data-id="cell-title"] input', pause: 2500 },
                ],
            },
            suggestions: ['Allow workshops up to a whole day', 'Refuse workshops shorter than 30 minutes'],
        },
        {
            title: 'Read only',
            text: 'A read-only duration still reads in words.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The timesheet is approved, so Jan\'s hours are locked.', do: 'show', target: '[data-id="cell-logged"] input', pause: 1800 },
                    { say: 'He forgot the last 45 minutes. Reopen the timesheet.', do: 'click', target: '[data-id="cell-approved"] button', pause: 1200 },
                    { say: 'Now the field takes text: type 3 hours.', do: 'click', target: '[data-id="cell-logged"] input', pause: 300 },
                    { say: 'Now the field takes text: type 3 hours.', do: 'type', text: ' 3 hours', pause: 400 },
                    { say: 'Now the field takes text: type 3 hours.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Approve it again: locked, and it still reads 3 hours.', do: 'click', target: '[data-id="cell-approved"] button', pause: 2400 },
                ],
            },
            suggestions: ['Add a second task and a read-only total for the week'],
        },
        {
            title: 'Your own unit words',
            text: 'Teach the field more unit words, such as h and m.',
            example: 'unit-words',
            demo: {
                steps: [
                    { say: 'Type the short way: 3 h.', do: 'click', target: '[data-id="cell-flight"] input', pause: 300 },
                    { say: 'Type the short way: 3 h.', do: 'type', text: ' 3 h', pause: 400 },
                    { say: 'Type the short way: 3 h.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'It reads 3 hours. Now 20 m.', do: 'click', target: '[data-id="cell-train"] input', pause: 300 },
                    { say: 'It reads 3 hours. Now 20 m.', do: 'type', text: ' 20 m', pause: 400 },
                    { say: 'It reads 3 hours. Now 20 m.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'That is 20 minutes.', do: 'click', target: '[data-id="cell-flight"] input', pause: 200 },
                    { say: 'That is 20 minutes.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Also accept the Czech words hodina and hodiny'],
        },
        {
            title: 'Change the list',
            text: 'Change the drop-down the field draws: here a hint and the minutes beside each choice.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-id="cell-baking"] .ms-ComboBox button', label: 'Choices with minutes' }],
                steps: [
                    { say: 'How long does the loaf bake? Your hint says what to type.', do: 'show', target: '[data-id="cell-baking"] input', pause: 1800 },
                    { say: 'Open the list: your minutes sit beside each choice.', do: 'click', target: '[data-id="cell-baking"] .ms-ComboBox button', pause: 1800 },
                    { say: 'Three quarters of an hour it is: pick 45 minutes.', do: 'click', target: 'text:45 minutes', pause: 2400 },
                ],
            },
            suggestions: ['Show the choices in bold', 'Make the list wider than the field with `dropdownWidth`'],
        },
    ],
}
