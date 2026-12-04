import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Task grid and Gantt',
    lead: 'An editable tree of tasks, with a Gantt chart that draws them on a timeline.',
    iconName: 'TimelineProgress',
    imports: "import { TaskDatasetControl, TaskGrid } from '@talxis/base-controls'\nimport { TaskGantt } from '@talxis/base-controls/gantt'",
    knowledge: ['task-grid', 'gantt', 'dataset-control'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Tasks as a tree',
            text: 'Tasks nest under their parent, and every level folds away.',
            example: 'tree',
            demo: {
                steps: [
                    { say: 'Too much detail? Fold a level and only the phases are left.', do: 'click', target: '[aria-label="Collapse one level"], [title="Collapse one level"]', pause: 1800 },
                    { say: 'Open just the design to work on it.', do: 'click', target: '.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button', pause: 1800 },
                    { say: 'Open one level again and the whole plan is back.', do: 'click', target: '[aria-label="Expand one level"], [title="Expand one level"]', pause: 2200 },
                ],
            },
            suggestions: ['Open every level of the tree when it loads', 'Add a Priority column with Low, Normal and High'],
        },
        {
            title: 'Add, edit and delete',
            text: 'Users add, rename and remove tasks, and each change saves at once.',
            example: 'editing',
            demo: {
                steps: [
                    { say: 'The casting needs a hair stylist: the + on its row adds a subtask.', do: 'hover', target: 'row:Cast the models', pause: 400 },
                    { say: 'The casting needs a hair stylist: the + on its row adds a subtask.', do: 'click', target: '.ag-row[row-id="cast"] button[data-id="addChild"]', pause: 900 },
                    { say: 'Type its name and press Enter: it is saved at once.', do: 'type', text: 'Book the hair stylist', pause: 300 },
                    { say: 'Type its name and press Enter: it is saved at once.', do: 'press', text: 'Enter', pause: 1800 },
                    { say: 'Ana takes it on.', do: 'doubleClick', target: 'cell:Book the hair stylist/owner', pause: 500 },
                    { say: 'Ana takes it on.', do: 'type', text: 'Ana Lima', pause: 300 },
                    { say: 'Ana takes it on.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Add new tasks at the bottom of their parent instead of the top', 'Hide the Delete command in the ribbon'],
        },
        {
            title: 'Drag to reorder',
            text: 'Drag a task above or below another, or hold it over one to nest it.',
            example: 'dragging',
            demo: {
                steps: [
                    { say: 'Put the travel in date order: drag the coach to the top.', do: 'drag', target: 'cell:Book the coach/subject', by: { x: 0, y: -96 }, pause: 1800 },
                    { say: 'Then the rooms.', do: 'drag', target: 'cell:Book the rooms/subject', by: { x: 0, y: -54 }, pause: 1800 },
                    { say: 'The dinner is part of the agenda: drag it between the agenda\'s tasks.', do: 'drag', target: 'cell:Reserve the dinner/subject', by: { x: 0, y: -189 }, pause: 2500 },
                ],
            },
            suggestions: ['Show a message when a task is moved under another parent', 'Keep the travel tasks inside Arrange travel'],
        },
        {
            title: 'A Gantt chart beside it',
            text: 'Each task is a bar the user can drag, stretch and hover for details.',
            example: 'gantt',
            demo: {
                steps: [
                    { say: 'Hover a bar: the tooltip has its owner, progress and dates.', do: 'hover', target: '.gantt_task_line[data-task-id="fitout"]', pause: 2200 },
                    { say: 'The sign maker is two days late: drag the signage on.', do: 'drag', target: '.gantt_task_line[data-task-id="signage"] .gantt_task_content', by: { x: 60, y: 0 }, pause: 2200 },
                    { say: 'The fitters finish: set it to 100% in the grid, and its bar fills.', do: 'doubleClick', target: 'cell:Fit out the shop/done', pause: 500 },
                    { say: 'The fitters finish: set it to 100% in the grid, and its bar fills.', do: 'type', text: '100', pause: 300 },
                    { say: 'The fitters finish: set it to 100% in the grid, and its bar fills.', do: 'press', text: 'Enter', pause: 2500 },
                ],
            },
            suggestions: ['Let the user draw a new task with Ctrl and drag', 'Give the chart more of the width'],
        },
    ],
}
