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
                    { say: 'It will take the painters five days. Type it.', do: 'click', target: '[data-id="cell-working-days"] input', pause: 300 },
                    { say: 'It will take the painters five days. Type it.', do: 'type', text: ' 5 days', pause: 400 },
                    { say: 'It will take the painters five days. Type it.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Leave the field: five working days are 2,400 minutes, not even two whole days.', do: 'click', target: '[data-id="cell-calendar-days"] input', pause: 200 },
                    { say: 'Leave the field: five working days are 2,400 minutes, not even two whole days.', do: 'press', text: 'Escape', pause: 2800 },
                ],
            },
            suggestions: ['Make a working day 7.5 hours'],
        },
        {
            title: 'Your own choices',
            text: 'Offer your own lengths and add what each one means; the user can still type any other.',
            example: 'presets',
            demo: {
                steps: [
                    { say: 'A first visit needs longer. Each length says when the visit would end.', do: 'click', target: '[data-id="cell-treatment"] .ms-ComboBox button', pause: 2200 },
                    { say: 'Pick 1 hour: Diego is out at 10:00.', do: 'click', target: 'text:1 hour', pause: 2000 },
                    { say: 'He needs 50 minutes, which is not on your list. Type it.', do: 'click', target: '[data-id="cell-treatment"] input', pause: 300 },
                    { say: 'He needs 50 minutes, which is not on your list. Type it.', do: 'type', text: ' 50 minutes', pause: 500 },
                    { say: 'Leave the field: it counts like any choice, and the visit ends at 9:50.', do: 'click', target: '[data-id="cell-patient"] input', pause: 2600 },
                ],
            },
            suggestions: ['Offer slots from 10 minutes to 1 hour in steps of 10', 'Refuse a visit longer than 2 hours'],
        },
        {
            title: 'Your own unit words',
            text: 'Teach the field the short words your users type, such as h and m.',
            example: 'unit-words',
            demo: {
                steps: [
                    { say: 'The flight is longer than planned. Type the short way: 3 h.', do: 'click', target: '[data-id="cell-flight"] input', pause: 300 },
                    { say: 'The flight is longer than planned. Type the short way: 3 h.', do: 'type', text: ' 3 h', pause: 400 },
                    { say: 'The flight is longer than planned. Type the short way: 3 h.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'It reads 3 hours. The train takes 30 m.', do: 'click', target: '[data-id="cell-train"] input', pause: 300 },
                    { say: 'It reads 3 hours. The train takes 30 m.', do: 'type', text: ' 30 m', pause: 400 },
                    { say: 'It reads 3 hours. The train takes 30 m.', do: 'press', text: 'Enter', pause: 200 },
                    { say: 'Understood as well: 3.5 hours on the way.', do: 'click', target: '[data-id="cell-flight"] input', pause: 200 },
                    { say: 'Understood as well: 3.5 hours on the way.', do: 'press', text: 'Escape', pause: 2500 },
                ],
            },
            suggestions: ['Also accept the Czech words hodina and hodiny'],
        },
    ],
}
