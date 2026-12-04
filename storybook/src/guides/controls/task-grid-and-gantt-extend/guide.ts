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
                steps: [
                    { say: 'Sign the headliner: set it to 100% and its bar turns green.', do: 'doubleClick', target: 'cell:Sign the headliner/done', pause: 500 },
                    { say: 'Sign the headliner: set it to 100% and its bar turns green.', do: 'type', text: '100', pause: 300 },
                    { say: 'Sign the headliner: set it to 100% and its bar turns green.', do: 'press', text: 'Enter', pause: 2200 },
                    { say: 'The stage hire is reopened at 80%. Its due date has passed, so it turns red.', do: 'doubleClick', target: 'cell:Hire the stage/done', pause: 500 },
                    { say: 'The stage hire is reopened at 80%. Its due date has passed, so it turns red.', do: 'type', text: '80', pause: 300 },
                    { say: 'The stage hire is reopened at 80%. Its due date has passed, so it turns red.', do: 'press', text: 'Enter', pause: 2500 },
                ],
            },
            suggestions: ['Colour the bars by owner', 'Make tasks due this week orange'],
        },
        {
            title: 'A tooltip of your own',
            text: 'The tooltip is built from its parts: status, owner, reviewer, progress and dates.',
            example: 'tooltip',
            demo: {
                steps: [
                    { say: 'The chef interview is stuck. Hover it: status, owner and reviewer.', do: 'hover', target: '.gantt_task_line[data-task-id="interview"]', pause: 2500 },
                    { say: 'Clara unblocks it in the grid.', do: 'doubleClick', target: 'cell:Chef interview/status', pause: 800 },
                    { say: 'Clara unblocks it in the grid.', do: 'click', target: '[role=option][title="In progress"]', pause: 1200 },
                    { say: 'The card reads the record, so it is up to date.', do: 'hover', target: '.gantt_task_line[data-task-id="interview"]', pause: 2500 },
                    { say: 'The card reads the record, so it is up to date.', do: 'hover', target: '.gantt_scale_cell', pause: 800 },
                ],
            },
            suggestions: ['Show how many days are left until the due date', 'Leave the reviewer out of the tooltip of finished tasks'],
        },
        {
            title: 'Text on the chart',
            text: 'A module writes each owner beside their bar and numbers the weeks.',
            example: 'chart-text',
            demo: {
                steps: [
                    { say: 'Each bar carries its owner. Drag the south lane: Pete goes with it.', do: 'drag', target: '.gantt_task_line[data-task-id="south"] .gantt_task_content', by: { x: 70, y: 0 }, pause: 2200 },
                    { say: 'Zoom out: the scale numbers the weeks of the plan.', do: 'click', target: '[aria-label="Zoom out"]', pause: 900 },
                    { say: 'Zoom out: the scale numbers the weeks of the plan.', do: 'click', target: '[aria-label="Zoom out"]', pause: 2500 },
                ],
            },
            suggestions: ['Show the % done inside each bar', 'Number the months of the plan instead of the weeks'],
        },
        {
            title: 'A menu on the bars',
            text: 'A module adds a right-click menu to the bars to add, finish and delete tasks.',
            example: 'bar-menu',
            suggestions: ['Add Move a week later to the menu', 'Leave Delete out for tasks that have subtasks'],
        },
    ],
}
