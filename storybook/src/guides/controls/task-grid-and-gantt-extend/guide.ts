import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Extend it',
    lead: 'Colour the bars by your rules, write names on the chart, and add your own tooltip and menu.',
    iconName: 'Puzzle',
    imports: "import { TaskGrid, TaskGantt, createTaskTooltipModule, IGanttModule, useGantt, useGanttService } from '@talxis/frontend'",
    knowledge: ['gantt', 'task-grid', 'task-stores', 'extending'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Colour bars by a rule',
            text: 'A few lines decide the colour of each bar: here done is green and late is red.',
            example: 'bar-colours',
            demo: {
                steps: [
                    { say: 'Red stands out: the fencing was due last week and is half done.', do: 'show', target: '.gantt_task_line[data-task-id="fence"]', pause: 2000 },
                    { say: 'It is up this morning. Set it to 100%, and its bar turns green.', do: 'doubleClick', target: 'cell:Fencing/done', pause: 500 },
                    { say: 'It is up this morning. Set it to 100%, and its bar turns green.', do: 'type', text: '100', pause: 300 },
                    { say: 'It is up this morning. Set it to 100%, and its bar turns green.', do: 'press', text: 'Enter', pause: 2400 },
                    { say: 'The permit was not final after all: back to 80%, and it turns red.', do: 'doubleClick', target: 'cell:Permit/done', pause: 500 },
                    { say: 'The permit was not final after all: back to 80%, and it turns red.', do: 'type', text: '80', pause: 300 },
                    { say: 'The permit was not final after all: back to 80%, and it turns red.', do: 'press', text: 'Enter', pause: 2400 },
                ],
            },
            suggestions: ['Colour tasks that have not started grey', 'Make tasks due this week orange'],
        },
        {
            title: 'A tooltip of your own',
            text: 'Show the fields your team asks about. The parts of the tooltip are ready to combine.',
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
            title: 'Names on the bars',
            text: 'Write the owner beside each bar, or any other text the chart should tell by itself.',
            example: 'chart-text',
            demo: {
                steps: [
                    { say: 'Who does what? The chart says it by itself: Pete has the south lane.', do: 'show', target: '.gantt_task_line[data-task-id="south"]', pause: 2000 },
                    { say: 'Pete is ill, so Mona takes over.', do: 'doubleClick', target: 'cell:South lane/owner', pause: 500 },
                    { say: 'Pete is ill, so Mona takes over.', do: 'type', text: 'Mona Haddad', pause: 300 },
                    { say: 'Pete is ill, so Mona takes over.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'Her name is on the bar at once.', do: 'show', target: '.gantt_task_line[data-task-id="south"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the % done inside each bar', 'Number the weeks of the plan on the scale'],
        },
        {
            title: 'A menu on the bars',
            text: 'Let users act on a bar where they see it, with a click, a tap or the right button.',
            example: 'bar-menu',
            demo: {
                steps: [
                    { say: 'The council said yes. Click its bar…', do: 'click', target: '.gantt_task_line[data-task-id="council"]', pause: 1400 },
                    { say: '…and mark the task as done, without looking for its row.', do: 'click', target: 'text:Mark as done', pause: 2200 },
                    { say: 'The schools want posters: add a subtask from the bar.', do: 'click', target: '.gantt_task_line[data-task-id="schools"]', pause: 1000 },
                    { say: 'The schools want posters: add a subtask from the bar.', do: 'click', target: 'text:Add a subtask', pause: 1000 },
                    { say: 'The schools want posters: add a subtask from the bar.', do: 'type', text: 'Posters', pause: 300 },
                    { say: 'The schools want posters: add a subtask from the bar.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Add Move a week later to the menu', 'Leave Delete out for tasks that have subtasks'],
        },
    ],
}
