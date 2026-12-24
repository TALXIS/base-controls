import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Planning in the chart',
    lead: 'Turn the chart into a planning board: links, deadlines, days off and tasks drawn by hand.',
    iconName: 'Calendar',
    imports: "import { TaskGantt, createLinksModule, createMarkersModule, createNonWorkingDaysModule, createTaskDrawingModule } from '@talxis/frontend'",
    knowledge: ['gantt', 'task-grid', 'task-stores'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'One task slips, the plan follows',
            text: 'Arrows show what waits for what. Your server moves the waiting tasks, and the chart shows it.',
            example: 'dependencies',
            demo: {
                steps: [
                    { say: 'Packing the desks runs late. Drag its bar on, and watch the rest of the plan.', do: 'drag', target: '.gantt_task_line[data-task-id="desks"] .gantt_task_content', by: { x: 135, y: 0 }, pause: 3000 },
                    { say: 'Every task that waits for the desks moved too, up to the first day in the new office.', do: 'show', target: '.gantt_task_line[data-task-id="firstday"] .gantt_task_content', pause: 2600 },
                    { say: 'The desks are packed: set them to 100%.', do: 'doubleClick', target: 'cell:Pack desks/done', pause: 500 },
                    { say: 'The desks are packed: set them to 100%.', do: 'type', text: '100', pause: 300 },
                    { say: 'The desks are packed: set them to 100%.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Packing, the phase above them, counts it in by itself.', do: 'show', target: 'cell:Packing/done', pause: 2400 },
                ],
            },
            suggestions: ['Colour the arrows into the first day in red', 'Start every new dependency from the end of the task before it'],
        },
        {
            title: 'Deadlines on the timeline',
            text: 'Lines mark today, the start and end of the project, and key dates of your own.',
            example: 'project',
            demo: {
                highlights: [{ target: 'text:Project end', label: 'The deadline' }],
                steps: [
                    { say: 'App 2.0 has four weeks, but its release lands after Project end.', do: 'show', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', pause: 2400 },
                    { say: 'Drag it back inside.', do: 'drag', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', by: { x: -110, y: 0 }, pause: 1800 },
                    { say: 'The store review has to come before it.', do: 'drag', target: '.gantt_task_line[data-task-id="review"] .gantt_task_content', by: { x: -120, y: 0 }, pause: 1800 },
                    { say: 'Now the plan meets its deadline.', do: 'show', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', pause: 2200 },
                ],
            },
            suggestions: ['Hide the today marker', 'Draw the project end as a dotted red line'],
        },
        {
            title: 'Weekends and holidays',
            text: 'Days off are shaded. A bar moved across them keeps its number of working days.',
            example: 'calendar',
            demo: {
                steps: [
                    { say: 'The cabinets take two days, but they arrive a day late. Drag them one day on.', do: 'drag', target: '.gantt_task_line[data-task-id="cabinets"] .gantt_task_content', by: { x: 78, y: 0 }, pause: 2500 },
                    { say: 'The fitters are away on Thursday, so the work now ends on Friday: still two days.', do: 'hover', target: '.gantt_task_line[data-task-id="cabinets"]', pause: 3000 },
                    { say: 'The fitters are away on Thursday, so the work now ends on Friday: still two days.', do: 'hover', target: '.gantt_scale_cell', pause: 800 },
                ],
            },
            suggestions: ['Make 1 January a day off every year', 'Take Friday and Saturday off in place of the weekend'],
        },
        {
            title: 'Draw tasks on the chart',
            text: 'Hold Alt and drag to give a task its dates, or Ctrl to draw a new one.',
            example: 'drawing',
            demo: {
                steps: [
                    { say: 'Nobody has planned the press release. Hold Alt and drag across its row.', do: 'drag', target: '.gantt_task_row[data-task-id="press"]', by: { x: 90, y: 0 }, hold: 'Alt', pause: 2600 },
                    { say: 'It has a bar, and its due date in the list.', do: 'show', target: 'cell:Press release/due', pause: 1800 },
                    { say: 'Which task is that bar? Click it, and its row is selected.', do: 'click', target: '.gantt_task_line[data-task-id="ads"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the drawn dates in a message after each new task', 'Let the user select bars with Shift and a box'],
        },
    ],
}
