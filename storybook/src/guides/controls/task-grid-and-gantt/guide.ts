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
            text: 'Turn on `enableCreation`, `enableEditing` and `enableDeletion` and give the grid `createTaskEditingModule()`. Click a cell to edit it, the + on a row to add a subtask, or New in the ribbon to add a task. Tick rows to delete them with Delete. Every change saves to the store at once.',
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
        {
            title: 'Dependencies, markers and days off',
            text: 'Arrows show which task waits for which. Drag from the dot at the end of a bar to another bar to add one, and double-click an arrow to delete it. The chart marks today and a content freeze, and shades weekends and an away day. Settings can hide the days off.',
            example: 'planning',
            suggestions: ['Add a marker for the launch party on the last day', 'Make Christmas Eve a day off every year'],
        },
        {
            title: 'Colour the bars by a rule',
            text: 'A hook on the chart\'s tasks sets each bar\'s colour from its record. Here finished tasks are green and late ones are red. Set % done to 100 to see a bar turn green.',
            example: 'bar-colours',
            suggestions: ['Colour the bars by owner', 'Show the owner\'s name to the right of each bar'],
        },
    ],
}
