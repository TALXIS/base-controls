import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Checklist',
    lead: 'A to-do list the user ticks off, renames, adds to and drags into order.',
    iconName: 'CheckList',
    imports: "import { Checklist, DatasetControl, sortChecklistProvider } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'data-providers', 'dataset-control'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'A list to tick off',
            text: 'Items tick off, rename, reorder and delete, and each change saves at once.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'cell:Order the coffee machine/completed', label: 'Tick it off' }],
                steps: [
                    { say: 'Tick off the coffee machine.', do: 'click', target: 'cell:Order the coffee machine/completed', pause: 1500 },
                    { say: 'Add an item in the last row.', do: 'click', target: '.ag-row-pinned input', pause: 400 },
                    { say: 'Add an item in the last row.', do: 'type', text: 'Train the staff', pause: 300 },
                    { say: 'Add an item in the last row.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Show the progress as a bar above the list', 'Start the list with every item unticked'],
        },
        {
            title: 'Owners and due dates',
            text: 'Other columns show beside each name, and a hook turns late dates red.',
            example: 'columns',
            demo: {
                highlights: [{ target: 'cell:Set up the laptop/duedate', label: 'Late: red' }],
                steps: [
                    { say: 'The laptop is late.', do: 'show', target: 'cell:Set up the laptop/duedate' },
                    { say: 'Tick it off.', do: 'click', target: 'cell:Set up the laptop/completed', pause: 900 },
                    { say: 'Done, so no longer red.', do: 'show', target: 'cell:Set up the laptop/duedate', pause: 2200 },
                ],
            },
            suggestions: ['Make the owner a choice of three people', 'Colour items due in the next three days orange'],
        },
        {
            title: 'A list to read',
            text: 'With no modules the list only shows its items.',
            example: 'read-only',
            demo: {
                highlights: [{ target: 'cell:First aid kit restocked/name', label: 'Nothing to tick or edit' }],
            },
            suggestions: ['Let the user tick items but not add or delete them'],
        },
    ],
}
