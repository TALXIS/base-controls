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
                    { say: 'The flyers are late. Tag them Urgent: double-click their tags.', do: 'doubleClick', target: 'cell:Print the flyers/tags', pause: 700 },
                    { say: 'The flyers are late. Tag them Urgent: double-click their tags.', do: 'type', text: 'Urg', pause: 800 },
                    { say: 'The flyers are late. Tag them Urgent: double-click their tags.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'The flyers are late. Tag them Urgent: double-click their tags.', do: 'press', text: 'Escape', pause: 1200 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'doubleClick', target: 'cell:Print the flyers/assignedto', pause: 700 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'type', text: 'Mei', pause: 800 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'Two people on the flyers now, and two tags.', do: 'press', text: 'Escape', pause: 2200 },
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
                    { say: 'The minibars are one third done. Open the task.', do: 'click', target: 'text:Stock the minibars', pause: 1200 },
                    { say: 'Tick off the snacks.', do: 'click', target: 'cell:Local snacks/iscompleted', pause: 1000 },
                    { say: 'Something was missing: add it at the end.', do: 'click', target: 'cell:Add an item.../name', pause: 400 },
                    { say: 'Something was missing: add it at the end.', do: 'type', text: 'Ice in the freezers', pause: 300 },
                    { say: 'Something was missing: add it at the end.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Close the panel: the grid now counts 2 of 4.', do: 'click', target: '.ms-Panel-closeButton', pause: 800 },
                    { say: 'Close the panel: the grid now counts 2 of 4.', do: 'show', target: 'cell:Stock the minibars/checklist__virtual', pause: 2200 },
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
                    { say: 'Who builds the walls? Users can keep that in a column of their own.', do: 'click', target: 'text:Edit columns', pause: 1000 },
                    { say: 'Pick the Supplier column.', do: 'click', target: '.ms-Panel input[role=combobox]', pause: 500 },
                    { say: 'Pick the Supplier column.', do: 'type', text: 'Supp', pause: 800 },
                    { say: 'Pick the Supplier column.', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'Save: every task has it now.', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'Type the supplier straight in.', do: 'doubleClick', target: 'cell:Build the walls/supplier_talxis_custom_column', pause: 500 },
                    { say: 'Type the supplier straight in.', do: 'type', text: 'Oak & Pine Ltd', pause: 300 },
                    { say: 'Type the supplier straight in.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Start with a Yes or no column called Approved', 'Put the Risk column before the due date'],
        },
    ],
}
