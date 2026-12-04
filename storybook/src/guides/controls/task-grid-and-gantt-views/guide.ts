import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Views and templates',
    lead: 'Show tasks as a tree or a sorted list, start work from templates, and hide finished tasks.',
    iconName: 'ViewList',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryTemplatesModule, PATH_COLUMN_NAME } from '@talxis/base-controls'",
    knowledge: ['task-grid', 'dataset-control'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'A tree or a flat list',
            text: 'A view can drop the tree for one list sorted by date, with each task\'s path.',
            example: 'views',
            demo: {
                steps: [
                    { say: 'Switch the same tasks to a tree.', do: 'click', target: 'text:By due date', pause: 800 },
                    { say: 'Switch the same tasks to a tree.', do: 'click', target: 'text:Whole plan', pause: 2000 },
                    { say: 'Search keeps each match under its parent.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search keeps each match under its parent.', do: 'type', text: 'Read the', pause: 300 },
                    { say: 'Search keeps each match under its parent.', do: 'press', text: 'Enter', pause: 2500 },
                ],
            },
            suggestions: ['Add a view with only the tasks of Ruth Adler', 'Sort the By due date view by owner, then by due date'],
        },
        {
            title: 'Start from a template',
            text: 'A template adds a task and all its subtasks in one go.',
            example: 'templates',
            demo: {
                steps: [
                    { say: 'Open New.', do: 'click', target: 'text:New', pause: 700 },
                    { say: 'Choose From template.', do: 'click', target: 'text:From template', pause: 700 },
                    { say: 'Pick Run a usability test.', do: 'click', target: 'text:Run a usability test', pause: 2500 },
                ],
            },
            suggestions: ['Add a template for a card sort with three steps', 'Give the subtasks of a template dates a week apart'],
        },
        {
            title: 'Finished tasks out of the way',
            text: 'Closed tasks are greyed out and locked, and one switch hides them.',
            example: 'finished',
            demo: {
                steps: [
                    { say: 'Closed tasks cannot be changed.', do: 'doubleClick', target: 'cell:Raise the walls/owner', pause: 1200 },
                    { say: 'Open Settings.', do: 'click', target: 'text:Settings', pause: 700 },
                    { say: 'Hide the closed tasks.', do: 'click', target: 'text:Hide inactive tasks', pause: 2500 },
                ],
            },
            suggestions: ['Show a tick beside every closed task', 'Hide closed tasks when the grid loads'],
        },
    ],
}
