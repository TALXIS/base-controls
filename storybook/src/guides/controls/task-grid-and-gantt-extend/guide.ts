import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'Extend it',
    lead: 'The chart takes hooks that change how each bar is drawn, tooltips composed from its own parts, and modules of your own that write on the chart and relabel its scale.',
    iconName: 'Puzzle',
    imports: "import { TaskDatasetControl, TaskGrid } from '@talxis/base-controls'\nimport { TaskGantt, TaskTooltip, createTaskTooltipModule, IGanttModule } from '@talxis/base-controls/gantt'",
    knowledge: ['gantt', 'task-grid', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Colour the bars by a rule',
            text: 'A hook on the chart\'s tasks sets each bar\'s colour from its record. Here finished tasks are green and late ones are red. Double-click a % done cell, set it to 100 and see the bar turn green.',
            example: 'bar-colours',
            suggestions: ['Colour the bars by owner', 'Make tasks due this week orange'],
        },
        {
            title: 'A tooltip of your own',
            text: 'Compose the tooltip from `TaskTooltip` parts in the module\'s `onRender` slot. This one shows the status as a coloured tag, the owner and the reviewer, then the progress and the dates. Hover a bar to see it.',
            example: 'tooltip',
            suggestions: ['Show how many days are left until the due date', 'Leave the reviewer out of the tooltip of finished tasks'],
        },
        {
            title: 'Text on the chart from a module',
            text: 'A module of your own hooks into the chart: it writes each owner beside their bar and numbers the weeks of the plan on the scale. Zoom in or out to see the weeks relabelled at every level.',
            example: 'chart-text',
            suggestions: ['Show the % done inside each bar', 'Number the months of the plan instead of the weeks'],
        },
    ],
}
