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
                highlights: [{ target: 'header:path__virtual', label: 'Where each task sits' }],
                steps: [
                    { say: 'Every task in one list, earliest first.', do: 'show', target: 'cell:Write the last chapter/due' },
                    { say: 'Switch views.', do: 'click', target: 'text:By due date', pause: 800 },
                    { say: 'Pick Whole plan.', do: 'click', target: 'text:Whole plan', pause: 2500 },
                ],
            },
            suggestions: ['Add a view with only the tasks of Tom Hughes', 'Sort the By due date view by owner, then by due date'],
        },
        {
            title: 'Start from a template',
            text: 'A template adds a task and all its subtasks in one go.',
            example: 'templates',
            demo: {
                highlights: [{ target: 'text:New', label: 'From template is here' }],
                steps: [
                    { say: 'Open New.', do: 'click', target: 'text:New', pause: 700 },
                    { say: 'Choose From template.', do: 'click', target: 'text:From template', pause: 700 },
                    { say: 'Pick Run a usability test.', do: 'click', target: 'text:Run a usability test', pause: 2500 },
                ],
            },
            suggestions: ['Add a template for a press release with three steps', 'Give the subtasks of a template dates a week apart'],
        },
        {
            title: 'Finished tasks out of the way',
            text: 'Closed tasks are greyed out and locked, and one switch hides them.',
            example: 'finished',
            demo: {
                highlights: [{ target: 'row:Dig the foundations', label: 'Closed and locked' }],
                steps: [
                    { say: 'Closed tasks cannot be changed.', do: 'doubleClick', target: 'cell:Raise the walls/owner', pause: 1200 },
                    { say: 'Open Settings.', do: 'click', target: 'text:Settings', pause: 700 },
                    { say: 'Hide the closed tasks.', do: 'click', target: 'text:Hide inactive tasks', pause: 2500 },
                ],
            },
            suggestions: ['Show closed tasks in grey', 'Hide closed tasks when the grid loads'],
        },
    ],
}
