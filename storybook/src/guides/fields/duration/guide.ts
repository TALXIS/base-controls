import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Duration',
    lead: 'How long something takes, typed in words such as 2 hours, and handed back in minutes.',
    iconName: 'Timer',
    imports: "import { Duration } from '@talxis/base-controls'",
    knowledge: ['form', 'localization'],
    sections: [
        {
            title: 'Typed in words',
            text: 'The user types 2 hours or 45 minutes, or picks from a list; you get minutes.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'input[value="1.5 hours"]', label: '90 minutes, in words' }],
                steps: [
                    { say: 'The demo runs long: make it two hours.', do: 'click', target: 'input[value="1.5 hours"]', pause: 300 },
                    { say: 'Type it in words.', do: 'type', text: '2 hours', pause: 400 },
                    { say: 'Leave the field: you get 120 minutes and the total follows.', do: 'click', target: 'input[value="30 minutes"]', pause: 2200 },
                    { say: 'Minutes work too.', do: 'type', text: '45 min', pause: 400 },
                    { say: 'Minutes work too.', do: 'click', target: 'input[value="15 minutes"]', pause: 2200 },
                ],
            },
            suggestions: ['Start with no duration', 'Add a lunch break to the agenda'],
        },
        {
            title: 'Working days',
            text: 'Tell the field how many hours make a day, and 3 days means three working days.',
            example: 'working-days',
            demo: {
                highlights: [{ target: 'input[value="3 days"]', label: '3 working days' }, { target: 'input[value="1 day"]', label: 'The same 24 hours' }],
                steps: [
                    { say: 'Plan five working days.', do: 'click', target: 'input[value="3 days"]', pause: 300 },
                    { say: 'Plan five working days.', do: 'type', text: '5 days', pause: 400 },
                    { say: 'That is 40 hours: under two calendar days.', do: 'click', target: 'input[value="1 day"]', pause: 2500 },
                ],
            },
            suggestions: ['Make a working day 7.5 hours'],
        },
        {
            title: 'Your own choices',
            text: 'Offer your own list of lengths; the user can still type any other.',
            example: 'presets',
            demo: {
                highlights: [{ target: '.ms-ComboBox button', label: 'Your slot lengths' }],
                steps: [
                    { say: 'Open the list of slot lengths.', do: 'click', target: '.ms-ComboBox button', pause: 1200 },
                    { say: 'Pick 45 minutes.', do: 'click', target: 'text:45 minutes', pause: 2000 },
                ],
            },
            suggestions: ['Offer slots from 10 minutes to 1 hour in steps of 10'],
        },
        {
            title: 'Validation messages',
            text: 'Check the minutes against your limits and the field shows your message.',
            example: 'validation',
            demo: {
                highlights: [{ target: 'text:A workshop lasts 4 hours at most.', label: 'Over your 4 hour limit' }],
                steps: [
                    { say: 'Five hours is over your limit.', do: 'show', target: 'text:A workshop lasts 4 hours at most.' },
                    { say: 'Make it three and a half.', do: 'click', target: 'input[value="5 hours"]', pause: 300 },
                    { say: 'Make it three and a half.', do: 'type', text: '3.5 hours', pause: 400 },
                    { say: 'Leave the field: ready to publish.', do: 'click', target: 'input[value="Latte art for beginners"]', pause: 2500 },
                ],
            },
            suggestions: ['Allow workshops up to a whole day', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'A read-only duration still reads in words.',
            example: 'read-only',
            demo: {
                highlights: [{ target: 'input[value="2.25 hours"]', label: '135 minutes, locked' }],
            },
        },
        {
            title: 'Your own unit words',
            text: 'Teach the field more unit words, such as h and m.',
            example: 'unit-words',
            demo: {
                highlights: [{ target: 'input[value="2.5 hours"]', label: 'Try 3 h or 45 m' }],
                steps: [
                    { say: 'Type the short way: 3 h.', do: 'click', target: 'input[value="2.5 hours"]', pause: 300 },
                    { say: 'Type the short way: 3 h.', do: 'type', text: '3 h', pause: 400 },
                    { say: 'Leave the field: it reads 3 hours.', do: 'click', target: 'input[value="45 minutes"]', pause: 1500 },
                    { say: 'And 20 m is 20 minutes.', do: 'type', text: '20 m', pause: 400 },
                    { say: 'And 20 m is 20 minutes.', do: 'click', target: 'input[value="3 hours"]', pause: 2200 },
                ],
            },
            suggestions: ['Also accept the Czech words hodina and hodiny'],
        },
        {
            title: 'Change the list',
            text: 'Change the drop-down the field draws: here a hint and the minutes beside each choice.',
            example: 'customise',
            demo: {
                highlights: [{ target: 'input[placeholder="Type or pick, such as 40 minutes"]', label: 'Your hint' }],
                steps: [
                    { say: 'Open the list.', do: 'click', target: '.ms-ComboBox button', pause: 1200 },
                    { say: 'Each choice shows its minutes too. Pick one.', do: 'click', target: 'text:45 minutes', pause: 2000 },
                ],
            },
            suggestions: ['Show the choices in bold', 'Make the list wider than the field with `dropdownWidth`'],
        },
    ],
}
