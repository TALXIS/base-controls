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
                    { say: 'What is due next? This view lists every task by date, with its path.', do: 'show', target: 'cell:Write the last chapter/path__virtual', pause: 2200 },
                    { say: 'The same tasks as a tree are one click away.', do: 'click', target: 'text:By due date', pause: 800 },
                    { say: 'The same tasks as a tree are one click away.', do: 'click', target: 'text:Whole plan', pause: 2000 },
                    { say: 'Search for the print run: the match keeps its parent around it.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search for the print run: the match keeps its parent around it.', do: 'type', text: 'Print', pause: 300 },
                    { say: 'Search for the print run: the match keeps its parent around it.', do: 'press', text: 'Enter', pause: 2500 },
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
                    { say: 'The prototype needs testing with shoppers. Open the + on its phase.', do: 'hover', target: 'row:Redesign the checkout', pause: 400 },
                    { say: 'The prototype needs testing with shoppers. Open the + on its phase.', do: 'click', target: '.ag-row[row-id="redesign"] button[data-id="addChild"]', pause: 900 },
                    { say: 'From template lists the plans the team keeps.', do: 'click', target: 'text:From template', pause: 1000 },
                    { say: 'Pick the usability test: it lands under the redesign.', do: 'click', target: 'text:Run a usability test', pause: 1800 },
                    { say: 'Open it: its three steps came with it, owners and all.', do: 'click', target: '[aria-label="Expand one level"], [title="Expand one level"]', pause: 2500 },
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
                    { say: 'The walls are up and the task is closed: it no longer opens for editing.', do: 'doubleClick', target: 'cell:Raise the walls/owner', pause: 1800 },
                    { say: 'Hide the closed tasks to see only the work left.', do: 'click', target: 'text:Settings', pause: 700 },
                    { say: 'Hide the closed tasks to see only the work left.', do: 'click', target: 'text:Hide inactive tasks', pause: 2500 },
                ],
            },
            suggestions: ['Show a tick beside every closed task', 'Hide closed tasks when the grid loads'],
        },
    ],
}
