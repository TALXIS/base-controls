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
                highlights: [{ target: '.gantt_task_link[data-link-id="desks-furniture"]', label: 'Waits for the packing' }],
                steps: [
                    { say: 'The network waits for the furniture: link them.', do: 'hover', target: '.gantt_task_line[data-task-id="furniture"]', pause: 600 },
                    { say: 'Drag from the end of one bar to the start of the next.', do: 'drag', target: '.gantt_task_line[data-task-id="furniture"] .gantt_link_control.task_end_date .gantt_link_point', by: { x: 30, y: 42 }, pause: 2500 },
                ],
            },
            suggestions: ['Colour the arrows into Go live red', 'Start every new dependency from the end of the task before it'],
        },
        {
            title: 'Markers and days off',
            text: 'Markers flag key dates, and shaded days off keep bars clear of holidays.',
            example: 'calendar',
            demo: {
                highlights: [{ target: 'text:Worktops arrive', label: 'A marker of your own' }, { target: 'text:Today', label: 'Today' }],
                steps: [
                    { say: 'Grey days are weekends and the fitters\' holiday.', do: 'show', target: '.gantt_task_line[data-task-id="cabinets"]' },
                    { say: 'Drag the cabinets onto the holiday.', do: 'drag', target: '.gantt_task_line[data-task-id="cabinets"]', by: { x: 40, y: 0 }, pause: 2500 },
                ],
            },
            suggestions: ['Add a marker for the launch party on the day after launch', 'Make 1 January a day off every year'],
        },
        {
            title: 'Draw tasks on the chart',
            text: 'Ctrl-drag draws a new task, and Alt-drag gives dates to a task with none.',
            example: 'drawing',
            demo: {
                highlights: [{ target: 'row:Write the press release', label: 'No dates yet' }, { target: '.gantt_task_line[data-task-id="reviews"]', label: 'Click to select' }],
                steps: [
                    { say: 'Click a bar to select its task.', do: 'click', target: '.gantt_task_line[data-task-id="reviews"]', pause: 1800 },
                    { say: 'Click another to move the selection.', do: 'click', target: '.gantt_task_line[data-task-id="ads"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the drawn dates in a message after each new task', 'Let the user select bars with Shift and a box'],
        },
        {
            title: 'The project\'s own dates',
            text: 'The project\'s start and end show on the timeline, so an overrun stands out.',
            example: 'project',
            demo: {
                highlights: [{ target: 'text:Project end', label: 'The deadline' }, { target: '.gantt_task_line[data-task-id="launch"]', label: 'Past the deadline' }],
                steps: [
                    { say: 'The release lands after the project ends.', do: 'show', target: '.gantt_task_line[data-task-id="launch"]' },
                    { say: 'Drag it back before the line.', do: 'drag', target: '.gantt_task_line[data-task-id="launch"]', by: { x: -70, y: 0 }, pause: 2500 },
                ],
            },
            suggestions: ['Hide the today marker', 'Draw the project end as a dotted red line'],
        },
    ],
}
