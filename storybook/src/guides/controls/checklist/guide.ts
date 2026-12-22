import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Checklist',
    lead: 'A to-do list the user ticks off, renames, adds to and drags into order.',
    iconName: 'CheckList',
    imports: "import { Checklist, DatasetControl, sortChecklistProvider } from '@talxis/frontend'",
    knowledge: ['checklist', 'grid', 'data', 'dataset-control'],
    usedIn: ['New starters'],
    sections: [
        {
            title: 'A list to tick off',
            text: 'Tick off, rename, drag, add and delete. Every change saves at once.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'The café opens soon and two of five jobs are done. Tick off the coffee machine.', do: 'click', target: 'cell:Order the coffee machine/completed', pause: 1600 },
                    { say: 'The menus go to the inspector too: drag them above the hygiene check.', do: 'drag', target: 'cell:Print the menus/name', by: { x: 0, y: -46 }, pause: 1800 },
                    { say: 'Someone has to make the coffee: add it in the last row.', do: 'click', target: 'cell:Add an item.../name', pause: 400 },
                    { say: 'Someone has to make the coffee: add it in the last row.', do: 'type', text: 'Train the baristas', pause: 300 },
                    { say: 'Someone has to make the coffee: add it in the last row.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Every change saved at once, and the count above follows.', do: 'show', target: 'text:3 of 6 done', pause: 2200 },
                ],
            },
            suggestions: ['Hide the progress bar once every item is done', 'Start the list with every item unticked'],
        },
        {
            title: 'Owners and due dates',
            text: 'Add any columns beside the name. A small rule turns late dates red.',
            example: 'columns',
            demo: {
                steps: [
                    { say: 'Two onboarding steps are overdue, so their dates are red.', do: 'show', target: 'cell:Set up the laptop/duedate', pause: 2000 },
                    { say: 'The laptop is ready: tick it off and its date is no longer red.', do: 'click', target: 'cell:Set up the laptop/completed', pause: 1800 },
                    { say: 'The badge arrived too.', do: 'click', target: 'cell:Order the door badge/completed', pause: 2200 },
                ],
            },
            suggestions: ['Make the owner a choice of three people', 'Colour items due in the next three days orange'],
        },
        {
            title: 'Lock the list once it is signed off',
            text: 'The same list turns into a record of what was done: nothing ticks, renames or moves.',
            example: 'sign-off',
            demo: {
                steps: [
                    { say: 'A fire safety round, with two checks to go. Do them both.', do: 'click', target: 'cell:First aid kit restocked/completed', pause: 1100 },
                    { say: 'A fire safety round, with two checks to go. Do them both.', do: 'click', target: 'cell:Escape plan in every room/completed', pause: 1100 },
                    { say: 'All five are done, so you can sign off.', do: 'click', target: 'text:Sign off', pause: 1800 },
                    { say: 'Now try to untick the alarm test. It stays as it was signed.', do: 'click', target: 'cell:Alarm tested on Monday/completed', pause: 2400 },
                ],
            },
            suggestions: ['Add a button that opens the list again', 'Write the date of the sign-off beside the button'],
        },
    ],
}
