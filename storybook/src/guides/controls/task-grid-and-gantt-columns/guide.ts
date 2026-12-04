import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'People, checklists and custom columns',
    lead: 'Give every task people, tags, a checklist and columns that users add themselves.',
    iconName: 'People',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createMemoryCustomColumnsModule } from '@talxis/base-controls'",
    knowledge: ['task-grid', 'checklist', 'data-providers'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'People and tags',
            text: 'Each task carries several people as avatars and several tags as coloured pills.',
            example: 'people-and-tags',
            demo: {
                steps: [
                    { say: 'Tag the flyers as urgent.', do: 'doubleClick', target: 'cell:Print the flyers/tags', pause: 700 },
                    { say: 'Type to search the tags.', do: 'type', text: 'Urg', pause: 900 },
                    { say: 'Pick Urgent.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'The flyers carry both tags.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
            suggestions: ['Add a Reviewers column that picks from the same people', 'Give the Social tag a darker blue'],
        },
        {
            title: 'A checklist per task',
            text: 'Each task shows how much of its checklist is done and opens it in a panel.',
            example: 'checklists',
            demo: {
                highlights: [{ target: 'cell:Stock the minibars/checklist__virtual', label: '1 of 3 done' }],
                steps: [
                    { say: 'Open the minibar task.', do: 'click', target: 'text:Stock the minibars', pause: 1200 },
                    { say: 'Tick Local snacks.', do: 'click', target: 'cell:Local snacks/iscompleted', pause: 1200 },
                    { say: 'Close the panel.', do: 'press', text: 'Escape', pause: 600 },
                    { say: 'The count in the grid follows.', do: 'show', target: 'cell:Stock the minibars/checklist__virtual', pause: 2200 },
                ],
            },
            suggestions: ['Show the task\'s due date at the top of the panel', 'Open the checklist from the Edit command in a ribbon too'],
        },
        {
            title: 'Columns users add',
            text: 'Users keep columns of their own on every task, with no change to the task table.',
            example: 'custom-columns',
            demo: {
                steps: [
                    { say: 'Open Edit columns.', do: 'click', target: 'text:Edit columns', pause: 1000 },
                    { say: 'Add the Supplier column.', do: 'click', target: '.ms-Panel input[role=combobox]', pause: 500 },
                    { say: 'Add the Supplier column.', do: 'type', text: 'Supp', pause: 800 },
                    { say: 'Add the Supplier column.', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'Save the columns.', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'Every task has the new column.', do: 'doubleClick', target: 'cell:Build the walls/supplier_talxis_custom_column', pause: 500 },
                    { say: 'Every task has the new column.', do: 'type', text: 'Oak & Pine Ltd', pause: 300 },
                    { say: 'Every task has the new column.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Start with a Yes or no column called Approved', 'Put the Risk column before the due date'],
        },
    ],
}
