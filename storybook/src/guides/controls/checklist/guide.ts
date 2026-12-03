import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Checklist',
    lead: 'A to-do list over any data provider: the user ticks items off, renames them, adds new ones, deletes them and drags them into order. Use it for steps that one person or a small team works through.',
    iconName: 'CheckList',
    imports: "import { Checklist, DatasetControl, sortChecklistProvider } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'data-providers', 'dataset-control'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'A list to tick off',
            text: '`fieldMapping` names the columns that hold the name, the order and whether an item is done. Tick an item, click a name to rename it, type in the last row to add one, drag a row to move it, or use the cross to delete it. Every change saves at once.',
            example: 'basics',
            suggestions: ['Show the progress as a bar above the list', 'Start the list with every item unticked'],
        },
        {
            title: 'Owners and due dates',
            text: 'Any other column of the provider shows beside the name. Here a hook on the cells colours a due date red when the item is late and not done yet.',
            example: 'columns',
            suggestions: ['Make the owner a choice of three people', 'Colour items due in the next three days orange'],
        },
        {
            title: 'A list the user cannot change',
            text: 'Pass `modules={[]}` and the list only shows the items: no ticking, no new-item row, no deleting and no dragging.',
            example: 'read-only',
            suggestions: ['Let the user tick items but not add or delete them'],
        },
        {
            title: 'Lock finished items',
            text: 'A lock hook on the editing module stops the user changing the name, owner or due date of an item once it is ticked off. Untick it to edit it again.',
            example: 'lock-finished',
            suggestions: ['Lock items that belong to someone else'],
        },
        {
            title: 'Your own check mark',
            text: 'The tick is a slot of the completion cell. Here `onRenderCheck` draws a star instead, set on the column from the grid\'s `onSetup`.',
            example: 'custom-check',
            suggestions: ['Draw a green tick in a circle instead of a star', 'Fade the names of finished items instead of striking them through'],
        },
    ],
}
