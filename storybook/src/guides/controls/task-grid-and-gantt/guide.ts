import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Task grid and Gantt',
    lead: 'A project plan: tasks with subtasks in a tree the user can edit and reorder, and a Gantt chart beside it that draws the same tasks on a timeline. Use it for any work that has a structure and dates.',
    iconName: 'TimelineProgress',
    imports: "import { TaskDatasetControl, TaskGrid } from '@talxis/base-controls'\nimport { TaskGantt } from '@talxis/base-controls/gantt'",
    knowledge: ['task-grid', 'gantt', 'dataset-control'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Tasks as a tree',
            text: '`TaskDatasetControl` loads the tasks from a store, and `TaskGrid` draws them as a tree by their parent. Click the arrow beside a task to show or hide its subtasks.',
            example: 'tree',
            suggestions: ['Open every level of the tree when it loads', 'Add a Priority column with Low, Normal and High'],
        },
        {
            title: 'Tasks the user can add, edit and delete',
            text: 'Turn on `enableCreation`, `enableEditing` and `enableDeletion` and give the grid `createTaskEditingModule()`. Double-click a cell to edit it, then press Enter or Tab to keep the value. Click the + on a row to add a subtask, or New to add a task. Tick rows and press Delete to remove them. Every change saves to the store at once.',
            example: 'editing',
            suggestions: ['Add new tasks at the bottom of their parent instead of the top', 'Hide the Delete command in the ribbon'],
        },
        {
            title: 'Drag tasks to reorder them',
            text: 'With `createTaskDraggingModule()`, drag a row above or below another task, or hold it over a task for a moment to make it a subtask. The order saves to the store.',
            example: 'dragging',
            suggestions: ['Show a message when a task is moved under another parent'],
        },
        {
            title: 'A Gantt chart beside the tasks',
            text: '`TaskGantt.Split` puts the grid and the chart side by side, row for row. Drag a bar to move a task, drag its ends to change its dates, and hover a bar for its details. Zoom with the slider.',
            example: 'gantt',
            suggestions: ['Let the user draw a new task with Ctrl and drag', 'Give the chart more of the width'],
        },
    ],
}
