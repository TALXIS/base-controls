import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Task grid and Gantt',
    lead: 'A project plan in your app: an editable tree of tasks with a Gantt chart beside it.',
    iconName: 'TimelineProgress',
    imports: "import { TaskGrid, TaskGantt } from '@talxis/frontend'",
    knowledge: ['task-grid', 'task-stores', 'gantt', 'dataset-control'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'A plan and its timeline',
            text: 'Every task is a row and a bar. Change one, and the other follows.',
            example: 'plan',
            demo: {
                steps: [
                    { say: 'A new shop opens in about two weeks. Point at a bar for its progress, dates and length.', do: 'hover', target: '.gantt_task_line[data-task-id="fitout"]', pause: 2200 },
                    { say: 'The sign maker is late: drag the signs on, and their due date in the list follows.', do: 'drag', target: '.gantt_task_line[data-task-id="signs"] .gantt_task_content', by: { x: 52, y: 0 }, pause: 2400 },
                    { say: 'The shelves are up: type 100 in the list, and their bar fills.', do: 'doubleClick', target: 'cell:Fit shelves/done', pause: 500 },
                    { say: 'The shelves are up: type 100 in the list, and their bar fills.', do: 'type', text: '100', pause: 300 },
                    { say: 'The shelves are up: type 100 in the list, and their bar fills.', do: 'press', text: 'Enter', pause: 2200 },
                    { say: 'Fold the plan to its phases, and the timeline folds with it.', do: 'click', target: '[aria-label="Collapse one level"], [title="Collapse one level"]', pause: 2400 },
                    { say: 'One click brings the tasks back.', do: 'click', target: '[aria-label="Expand one level"], [title="Expand one level"]', pause: 1800 },
                ],
            },
            suggestions: ['Shade the weekends on the chart', 'Add an Owner column before the due date', 'Leave the chart out and show only the tasks'],
        },
        {
            title: 'Add, edit and delete',
            text: 'Users add tasks and subtasks and type straight into any cell. Each change saves at once.',
            example: 'editing',
            demo: {
                steps: [
                    { say: 'The casting needs a hair stylist: the + on its row adds a subtask.', do: 'hover', target: 'row:Cast the models', pause: 400 },
                    { say: 'The casting needs a hair stylist: the + on its row adds a subtask.', do: 'click', target: '.ag-row[row-id="cast"] button[data-id="addChild"]', pause: 900 },
                    { say: 'Type its name and press Enter: it is saved at once.', do: 'type', text: 'Find a stylist', pause: 300 },
                    { say: 'Type its name and press Enter: it is saved at once.', do: 'press', text: 'Enter', pause: 1800 },
                    { say: 'Ana takes it on.', do: 'doubleClick', target: 'cell:Find a stylist/owner', pause: 500 },
                    { say: 'Ana takes it on.', do: 'type', text: 'Ana Lima', pause: 300 },
                    { say: 'Ana takes it on.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Add new tasks at the bottom of their parent instead of the top', 'Hide the Delete command in the ribbon'],
        },
        {
            title: 'Drag to reorder',
            text: 'Drag a task above or below another, or hold it over one to nest it.',
            example: 'dragging',
            demo: {
                steps: [
                    { say: 'Put the travel in date order: drag the coach to the top.', do: 'drag', target: 'cell:Book the coach/subject', by: { x: 0, y: -96 }, pause: 1800 },
                    { say: 'Then the rooms.', do: 'drag', target: 'cell:Book the rooms/subject', by: { x: 0, y: -54 }, pause: 1800 },
                    { say: 'The dinner is part of the agenda: drag it between the agenda\'s tasks.', do: 'drag', target: 'cell:Reserve dinner/subject', by: { x: 0, y: -189 }, pause: 2500 },
                ],
            },
            suggestions: ['Show a message when a task is moved under another parent', 'Keep the travel tasks inside Arrange travel'],
        },
    ],
}
