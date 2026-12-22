import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'People, checklists and custom columns',
    lead: 'Give every task people, tags, a checklist and columns that users add themselves.',
    iconName: 'People',
    imports: "import { TaskGrid, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createMemoryCustomColumnsModule } from '@talxis/frontend'",
    knowledge: ['task-grid', 'task-stores', 'checklist', 'data'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'People and tags',
            text: 'A task has as many people and tags as it needs, shown as photos and coloured pills.',
            example: 'people-and-tags',
            demo: {
                steps: [
                    { say: 'The printer waits for the flyers. Tag them Urgent: double-click their tags.', do: 'doubleClick', target: 'cell:Print the flyers/tags', pause: 700 },
                    { say: 'The printer waits for the flyers. Tag them Urgent: double-click their tags.', do: 'type', text: 'Urg', pause: 800 },
                    { say: 'The printer waits for the flyers. Tag them Urgent: double-click their tags.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'The printer waits for the flyers. Tag them Urgent: double-click their tags.', do: 'press', text: 'Escape', pause: 1200 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'doubleClick', target: 'cell:Print the flyers/assignedto', pause: 700 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'type', text: 'Mei', pause: 800 },
                    { say: 'And ask Mei to help: people are picked the same way.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'Omar and Mei share the flyers now, and everyone sees they are urgent.', do: 'press', text: 'Escape', pause: 2200 },
                ],
            },
            suggestions: ['Add a Reviewers column that picks from the same people', 'Give the Social tag a darker blue'],
        },
        {
            title: 'A checklist per task',
            text: 'A task can hold a checklist. The plan shows how much of it is done.',
            example: 'checklists',
            demo: {
                highlights: [{ target: 'cell:Stock minibars/checklist__virtual', label: '1 of 3 done' }],
                steps: [
                    { say: 'The minibars are one third done. Open the task.', do: 'click', target: 'text:Stock minibars', pause: 1200 },
                    { say: 'Tick off the snacks.', do: 'click', target: 'cell:Local snacks/iscompleted', pause: 1000 },
                    { say: 'Something was missing: add it at the end.', do: 'click', target: 'cell:Add an item.../name', pause: 400 },
                    { say: 'Something was missing: add it at the end.', do: 'type', text: 'Ice in the freezers', pause: 300 },
                    { say: 'Something was missing: add it at the end.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Close the panel: the grid now counts 2 of 4.', do: 'click', target: '.ms-Panel-closeButton', pause: 800 },
                    { say: 'Close the panel: the grid now counts 2 of 4.', do: 'show', target: 'cell:Stock minibars/checklist__virtual', pause: 2200 },
                ],
            },
            suggestions: ['Show the task\'s due date at the top of the panel', 'Open the checklist from the Edit command in a ribbon too'],
        },
        {
            title: 'Columns your users add',
            text: 'Each team keeps what it needs on its tasks, and nobody has to change the database.',
            example: 'custom-columns',
            demo: {
                steps: [
                    { say: 'The team wants to note who builds what. Open the columns.', do: 'click', target: 'text:Edit columns', pause: 1000 },
                    { say: 'Pick Supplier, a column the team made.', do: 'click', target: '.ms-Panel input[role=combobox]', pause: 500 },
                    { say: 'Pick Supplier, a column the team made.', do: 'type', text: 'Supp', pause: 800 },
                    { say: 'Pick Supplier, a column the team made.', do: 'press', text: 'Enter', pause: 800 },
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
