import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Planning in the chart',
    lead: 'Turn the chart into a planning board: links, markers, days off and the project\'s dates.',
    iconName: 'Calendar',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryDependenciesModule, createMemoryProjectModule } from '@talxis/base-controls'\nimport { TaskGantt, createLinksModule, createMarkersModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createTaskDrawingModule } from '@talxis/base-controls/gantt'",
    knowledge: ['gantt', 'task-grid'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Tasks that wait',
            text: 'Arrows link tasks that cannot start before another one ends.',
            example: 'dependencies',
            demo: {
                steps: [
                    { say: 'Let the packing run late: the arrow into the move doubles back.', do: 'drag', target: '.gantt_task_line[data-task-id="desks"]', by: { x: 140, y: 0 }, pause: 2500 },
                    { say: 'Move the furniture after it: the arrow runs forward again.', do: 'drag', target: '.gantt_task_line[data-task-id="furniture"]', by: { x: 105, y: 0 }, pause: 2500 },
                ],
            },
            suggestions: ['Colour the arrows into the first day in red', 'Start every new dependency from the end of the task before it'],
        },
        {
            title: 'Markers and days off',
            text: 'Markers flag key dates, and shaded days off keep bars clear of holidays.',
            example: 'calendar',
            demo: {
                steps: [
                    { say: 'Grey days are weekends and the fitters\' holiday.', do: 'show', target: '.gantt_non_working_day' },
                    { say: 'Drag the worktops earlier: they step over the days off.', do: 'drag', target: '.gantt_task_line[data-task-id="worktops"]', by: { x: -100, y: 0 }, pause: 2500 },
                    { say: 'Or hide the days off.', do: 'click', target: 'text:Settings', pause: 700 },
                    { say: 'Or hide the days off.', do: 'click', target: 'text:Hide non-working days', pause: 2500 },
                ],
            },
            suggestions: ['Add a marker for the handover party the day after the handover', 'Make 1 January a day off every year'],
        },
        {
            title: 'Draw tasks on the chart',
            text: 'Ctrl-drag draws a new task, and Alt-drag gives dates to a task with none.',
            example: 'drawing',
            demo: {
                highlights: [{ target: 'row:Write the press release', label: 'No dates yet' }],
                steps: [
                    { say: 'Click a bar: its row is selected in the grid.', do: 'click', target: '.gantt_task_line[data-task-id="reviews"]', pause: 1800 },
                    { say: 'Click another: the selection follows.', do: 'click', target: '.gantt_task_line[data-task-id="ads"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the drawn dates in a message after each new task', 'Let the user select bars with Shift and a box'],
        },
        {
            title: 'The project\'s own dates',
            text: 'The project\'s start and end show on the timeline, so an overrun stands out.',
            example: 'project',
            demo: {
                steps: [
                    { say: 'The release lands after Project end: drag it back.', do: 'drag', target: '.gantt_task_line[data-task-id="launch"] .gantt_task_content', by: { x: -130, y: 0 }, pause: 2000 },
                    { say: 'Pull the store review in too.', do: 'drag', target: '.gantt_task_line[data-task-id="review"]', by: { x: -130, y: 0 }, pause: 2500 },
                ],
            },
            suggestions: ['Hide the today marker', 'Draw the project end as a dotted red line'],
        },
    ],
}
