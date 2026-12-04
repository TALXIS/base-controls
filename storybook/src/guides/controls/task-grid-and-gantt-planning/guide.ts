import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Planning in the chart',
    lead: 'Modules turn the Gantt chart into a planning board: arrows between tasks that wait for each other, markers and days off on the timeline, and new tasks drawn straight on the chart.',
    iconName: 'Calendar',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryDependenciesModule, createMemoryProjectModule } from '@talxis/base-controls'\nimport { TaskGantt, createLinksModule, createMarkersModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createTaskDrawingModule } from '@talxis/base-controls/gantt'",
    knowledge: ['gantt', 'task-grid'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Tasks that wait for each other',
            text: '`createMemoryDependenciesModule` holds the dependencies and `createLinksModule` draws them as arrows. Hover a bar and drag from the dot at its end to the dot at the start of another bar to add one. Double-click an arrow to delete it.',
            example: 'dependencies',
            suggestions: ['Colour the arrows into Go live red', 'Start every new dependency from the end of the task before it'],
        },
        {
            title: 'Markers and days off',
            text: 'Markers draw a line and a label on the timeline: today, the design sign-off and a content freeze. Zoom in until the scale shows days to see the days off shaded: weekends, an away day and Christmas every year. A bar dropped on a day off moves off it. Open Settings to hide the days off.',
            example: 'calendar',
            suggestions: ['Add a marker for the launch party on the day after launch', 'Make 1 January a day off every year'],
        },
        {
            title: 'Draw tasks on the chart',
            text: 'With `createTaskDrawingModule`, hold Ctrl and drag along a row to draw a new task above it, then type its name. Write the release notes has no dates yet: hold Alt and drag across its row to give it some. `createTaskSelectionModule` selects a task when you click its bar, and Ctrl+click adds more.',
            example: 'drawing',
            suggestions: ['Show the drawn dates in a message after each new task', 'Let the user select bars with Shift and a box'],
        },
        {
            title: 'The project\'s own dates',
            text: '`createMemoryProjectModule` loads the project the tasks belong to, and the markers module draws its start and end in purple. The plan runs past Project end: drag the Go live diamond back before the line. Zoom to fit and Go to today in the ribbon move the timeline.',
            example: 'project',
            suggestions: ['Hide the today marker', 'Draw the project end as a dotted red line'],
        },
    ],
}
