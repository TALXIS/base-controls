import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Task grid and Gantt',
    title: 'People, checklists and custom columns',
    lead: 'Task modules give every task more than its own columns: the people and tags on it, how far its checklist is, and columns your users add themselves. Each keeps its data in its own store.',
    iconName: 'People',
    imports: "import { TaskDatasetControl, TaskGrid, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createMemoryCustomColumnsModule } from '@talxis/base-controls'",
    knowledge: ['task-grid', 'checklist', 'data-providers'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'People and tags on every task',
            text: '`createMemoryLookupManyModule` gives a task several people and several tags, drawn as avatars and coloured pills. Double-click a Tags cell to add or remove a tag, and type to search. Click the People header, choose Filter By and pick a person to see only their tasks.',
            example: 'people-and-tags',
            suggestions: ['Add a Reviewers column that picks from the same people', 'Give the Development tag a darker blue'],
        },
        {
            title: 'A checklist on every task',
            text: '`createMemoryTaskChecklistModule` shows how many of a task\'s checklist items are done. Here the task store opens a task in a panel with its checklist: click Write the sitemap, tick an item or add one, and close the panel. The count in the grid follows.',
            example: 'checklists',
            suggestions: ['Show the task\'s due date at the top of the panel', 'Open the checklist from the Edit command in a ribbon too'],
        },
        {
            title: 'Columns your users add',
            text: 'With `createMemoryCustomColumnsModule` users keep columns of their own on every task, with no change to the task table. Double-click a Budget cell to change it. Open Edit columns to add Supplier, or use Add custom column for a new one.',
            example: 'custom-columns',
            suggestions: ['Start with a Yes or no column called Approved', 'Put the Risk column before the due date'],
        },
    ],
}
