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
                highlights: [{ target: '.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button', label: 'Fold the subtasks away' }],
                steps: [
                    { say: 'Design the pages has two subtasks.', do: 'show', target: '.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button' },
                    { say: 'Fold them away.', do: 'click', target: '.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button' },
                    { say: 'Fold Build and launch too.', do: 'click', target: '.ag-row[row-id="build"] .talxis__baseControl__GroupingToggle button' },
                    { say: 'Open Design the pages again.', do: 'click', target: '.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button', pause: 2000 },
                ],
            },
            suggestions: ['Open every level of the tree when it loads', 'Add a Priority column with Low, Normal and High'],
        },
        {
            title: 'Add, edit and delete',
            text: 'Users add, rename and remove tasks, and each change saves at once.',
            example: 'editing',
            demo: {
                highlights: [{ target: 'cell:Book the studio/owner', label: 'Double-click to edit' }, { target: 'text:New', label: 'Add a task' }],
                steps: [
                    { say: 'Give the studio booking to Ana.', do: 'doubleClick', target: 'cell:Book the studio/owner', pause: 500 },
                    { say: 'Give the studio booking to Ana.', do: 'type', text: 'Ana Lima', pause: 300 },
                    { say: 'Give the studio booking to Ana.', do: 'press', text: 'Enter', pause: 1800 },
                    { say: 'The + on a row adds a subtask.', do: 'hover', target: 'row:Cast the models', pause: 400 },
                    { say: 'The + on a row adds a subtask.', do: 'click', target: '.ag-row[row-id="cast"] button[data-id="addChild"]', pause: 900 },
                    { say: 'Name it and press Enter.', do: 'type', text: 'Book the hair stylist', pause: 300 },
                    { say: 'Name it and press Enter.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Add new tasks at the bottom of their parent instead of the top', 'Hide the Delete command in the ribbon'],
        },
        {
            title: 'Drag to reorder',
            text: 'Drag a task above or below another, or hold it over one to nest it.',
            example: 'dragging',
            demo: {
                highlights: [{ target: 'row:Book the coach', label: 'Drag any row' }],
                steps: [
                    { say: 'The coach must be booked first.', do: 'show', target: 'cell:Book the coach/subject' },
                    { say: 'Drag it above the dinner.', do: 'drag', target: 'cell:Book the coach/subject', by: { x: 0, y: -96 }, pause: 2500 },
                ],
            },
            suggestions: ['Show a message when a task is moved under another parent'],
        },
        {
            title: 'A Gantt chart beside it',
            text: 'Each task is a bar the user can drag, stretch and hover for details.',
            example: 'gantt',
            demo: {
                highlights: [{ target: '.gantt_task_line[data-task-id="signage"]', label: 'Drag to move' }, { target: '[aria-label="Zoom in"]', label: 'Zoom the timeline' }],
                steps: [
                    { say: 'Hover a bar for its details.', do: 'hover', target: '.gantt_task_line[data-task-id="fitout"]', pause: 2200 },
                    { say: 'Drag the signage two days later.', do: 'drag', target: '.gantt_task_line[data-task-id="signage"]', by: { x: 60, y: 0 }, pause: 2500 },
                ],
            },
            suggestions: ['Let the user draw a new task with Ctrl and drag', 'Give the chart more of the width'],
        },
    ],
}
