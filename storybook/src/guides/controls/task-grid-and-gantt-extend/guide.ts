import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Extend it',
    lead: 'Hooks and modules of your own colour the bars, build the tooltip and write on the chart.',
    iconName: 'Puzzle',
    imports: "import { TaskDatasetControl, TaskGrid } from '@talxis/base-controls'\nimport { TaskGantt, TaskTooltip, createTaskTooltipModule, IGanttModule, useGantt, useGanttService } from '@talxis/base-controls/gantt'",
    knowledge: ['gantt', 'task-grid', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Colour bars by a rule',
            text: 'A hook colours each bar from its record: done is green, late is red.',
            example: 'bar-colours',
            demo: {
                highlights: [{ target: '.gantt_task_line[data-task-id="headliner"]', label: 'Late: red' }, { target: '.gantt_task_line[data-task-id="permit"]', label: 'Done: green' }],
                steps: [
                    { say: 'The headliner is late.', do: 'show', target: '.gantt_task_line[data-task-id="headliner"]' },
                    { say: 'Mark it 100% done.', do: 'doubleClick', target: 'cell:Sign the headliner/done', pause: 500 },
                    { say: 'Mark it 100% done.', do: 'type', text: '100', pause: 300 },
                    { say: 'Mark it 100% done.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The bar turns green.', do: 'show', target: '.gantt_task_line[data-task-id="headliner"]', pause: 2200 },
                ],
            },
            suggestions: ['Colour the bars by owner', 'Make tasks due this week orange'],
        },
        {
            title: 'A tooltip of your own',
            text: 'The tooltip is built from its parts: status, owner, reviewer, progress and dates.',
            example: 'tooltip',
            demo: {
                highlights: [{ target: '.gantt_task_line[data-task-id="interview"]', label: 'Hover for the card' }],
                steps: [
                    { say: 'Hover a bar for its card.', do: 'hover', target: '.gantt_task_line[data-task-id="interview"]', pause: 2500 },
                    { say: 'Each task has its own status.', do: 'hover', target: '.gantt_task_line[data-task-id="cover"]', pause: 2500 },
                ],
            },
            suggestions: ['Show how many days are left until the due date', 'Leave the reviewer out of the tooltip of finished tasks'],
        },
        {
            title: 'Text on the chart',
            text: 'A module writes each owner beside their bar and numbers the weeks.',
            example: 'chart-text',
            demo: {
                highlights: [{ target: 'text:Week 2', label: 'Weeks of the plan' }, { target: '.gantt_task_line[data-task-id="north"] ~ .gantt_side_content, .owner', label: 'Owner beside the bar' }],
                steps: [
                    { say: 'Zoom out: the weeks are renumbered.', do: 'click', target: '[aria-label="Zoom out"]', pause: 900 },
                    { say: 'Zoom out: the weeks are renumbered.', do: 'click', target: '[aria-label="Zoom out"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the % done inside each bar', 'Number the months of the plan instead of the weeks'],
        },
        {
            title: 'A menu on the bars',
            text: 'A module adds a right-click menu to the bars to add, finish and delete tasks.',
            example: 'bar-menu',
            demo: {
                highlights: [{ target: '.gantt_task_line[data-task-id="schools"]', label: 'Right-click for the menu' }],
            },
            suggestions: ['Add Move a week later to the menu', 'Leave Delete out for tasks that have subtasks'],
        },
    ],
}
