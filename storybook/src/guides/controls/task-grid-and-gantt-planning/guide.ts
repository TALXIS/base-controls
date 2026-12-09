import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Planning in the chart',
    lead: 'Turn the chart into a planning board: links, markers, days off and the project\'s dates.',
    iconName: 'Calendar',
    imports: "import { TaskGrid, createMemoryDependenciesModule, createMemoryProjectModule } from '@talxis/base-controls'\nimport { TaskGantt, createLinksModule, createMarkersModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createTaskDrawingModule } from '@talxis/base-controls/gantt'",
    knowledge: ['gantt', 'task-grid'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Tasks that wait',
            text: 'Arrows link tasks that wait, and the store reschedules them and their parents when one slips.',
            example: 'dependencies',
            demo: {
                steps: [
                    { say: 'Packing the desks runs five days late: drag its bar and watch the plan.', do: 'drag', target: '.gantt_task_line[data-task-id="desks"] .gantt_task_content', by: { x: 170, y: 0 }, pause: 2800 },
                    { say: 'The furniture, the network and the first day wait for the desks, so they slide too.', do: 'show', target: '.gantt_task_line[data-task-id="network"]', pause: 2200 },
                    { say: 'Pack up and Move in stretch to cover their subtasks.', do: 'show', target: '.gantt_task_line[data-task-id="pack"]', pause: 2200 },
                    { say: 'Pull the network ahead of the furniture: it goes back to wait its turn.', do: 'drag', target: '.gantt_task_line[data-task-id="network"] .gantt_task_content', by: { x: -170, y: 0 }, pause: 2800 },
                    { say: 'Finish the desks in the grid.', do: 'doubleClick', target: 'cell:Pack the desks/done', pause: 500 },
                    { say: 'Finish the desks in the grid.', do: 'type', text: '100', pause: 300 },
                    { say: 'Finish the desks in the grid.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Pack up rolls its % done up from its subtasks.', do: 'show', target: 'cell:Pack up/done', pause: 2200 },
                ],
            },
            suggestions: ['Colour the arrows into the first day in red', 'Start every new dependency from the end of the task before it'],
        },
        {
            title: 'Markers and days off',
            text: 'Markers flag key dates, and shaded days off keep bars clear of holidays.',
            example: 'calendar',
            demo: {
                highlights: [{ target: 'text:Worktops arrive', label: 'A marker' }],
                steps: [
                    { say: 'The cabinets start a day late: drag them, and mind the fitters\' day off.', do: 'drag', target: '.gantt_task_line[data-task-id="cabinets"] .gantt_task_content', by: { x: 62, y: 0 }, pause: 2500 },
                    { say: 'Three working days now end on Friday: the holiday does not count.', do: 'show', target: '.gantt_task_line[data-task-id="cabinets"]', pause: 2000 },
                    { say: 'A marker flags Monday, when the worktops arrive and their fitting starts.', do: 'show', target: 'text:Worktops arrive', pause: 2000 },
                    { say: 'Settings hide the days off when they get in the way.', do: 'click', target: 'text:Settings', pause: 700 },
                    { say: 'Settings hide the days off when they get in the way.', do: 'click', target: 'text:Hide non-working days', pause: 1500 },
                    { say: 'Settings hide the days off when they get in the way.', do: 'press', text: 'Escape', pause: 1500 },
                ],
            },
            suggestions: ['Add a marker for the handover party the day after the handover', 'Make 1 January a day off every year'],
        },
        {
            title: 'Draw tasks on the chart',
            text: 'Click a bar to select its task, Ctrl-drag to draw a new task, Alt-drag to date one with none.',
            example: 'drawing',
            demo: {
                highlights: [{ target: 'row:Write the press release', label: 'No dates yet' }],
                steps: [
                    { say: 'Which task is that bar? Click it: the grid selects its row.', do: 'click', target: '.gantt_task_line[data-task-id="reviews"]', pause: 1800 },
                    { say: 'Click another: the selection follows, and the line below names it.', do: 'click', target: '.gantt_task_line[data-task-id="ads"]', pause: 2200 },
                    { say: 'Your turn: the press release has no dates. Hold Alt and drag across its row.', do: 'show', target: '.gantt_task_row[data-task-id="press"]', pause: 2800 },
                ],
            },
            suggestions: ['Show the drawn dates in a message after each new task', 'Let the user select bars with Shift and a box'],
        },
        {
            title: 'The project\'s own dates',
            text: 'The project\'s start and end show on the timeline, so an overrun stands out.',
            example: 'project',
            demo: {
                highlights: [{ target: 'text:Project end', label: 'The end' }],
                steps: [
                    { say: 'App 2.0 has four weeks, but the release lands after Project end.', do: 'show', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', pause: 2400 },
                    { say: 'Drag it back inside.', do: 'drag', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', by: { x: -130, y: 0 }, pause: 1800 },
                    { say: 'The store review has to come before it.', do: 'drag', target: '.gantt_task_line[data-task-id="review"] .gantt_task_content', by: { x: -130, y: 0 }, pause: 1800 },
                    { say: 'Every bar now ends before Project end.', do: 'show', target: '.gantt_task_line[data-task-id="review"]', pause: 2200 },
                ],
            },
            suggestions: ['Hide the today marker', 'Draw the project end as a dotted red line'],
        },
    ],
}
