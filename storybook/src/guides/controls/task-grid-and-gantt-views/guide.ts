import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Views and templates',
    lead: 'The same tasks in more than one shape: a tree or a flat list sorted your way, new work started from a template, and finished tasks kept out of the way.',
    iconName: 'ViewList',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryTemplatesModule, PATH_COLUMN_NAME } from '@talxis/base-controls'",
    knowledge: ['task-grid', 'dataset-control'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'A tree or a flat list',
            text: '`getViews` and `getView` give the user views to switch between. Switch to By due date: every task in one list, earliest first, with the path to it. Open Settings and turn on Show hierarchy to see the same view as a tree. Type in the search box to find a task in either.',
            example: 'views',
            suggestions: ['Add a view with only the tasks of Tom Hughes', 'Sort the By due date view by owner, then by due date'],
        },
        {
            title: 'Start from a template',
            text: 'With `createMemoryTemplatesModule`, open New and choose From template, then Run a usability test: the task and its subtasks are added at once. The + on a row offers the templates as subtasks. Tick a task and use Save as template to keep it, then find it under From template.',
            example: 'templates',
            suggestions: ['Add a template for a press release with three steps', 'Give the subtasks of a template dates a week apart'],
        },
        {
            title: 'Finished tasks out of the way',
            text: 'A task whose state is not 0 is closed: it is greyed out with a lock and cannot be changed. Double-click the owner of Agree the goals and nothing opens. Open Settings and turn on Hide inactive tasks to leave the closed tasks out.',
            example: 'finished',
            suggestions: ['Show closed tasks in grey', 'Hide closed tasks when the grid loads'],
        },
    ],
}
