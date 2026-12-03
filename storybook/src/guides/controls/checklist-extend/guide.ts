import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Checklist',
    title: 'Extend it',
    lead: 'The checklist is a grid, so every grid hook and cell slot works on it. Lock items by a rule, change how the check and the names look, and add your own commands to an item.',
    iconName: 'Puzzle',
    imports: "import { Checklist, ChecklistUiNameCellComponents, ICompletionCellComponents, IGrid } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'extension-model'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'Lock finished items',
            text: 'A lock hook on the editing module stops the user changing the name, owner or due date of an item once it is ticked off. Double-click Sign the lease: nothing opens. Untick it to edit it again.',
            example: 'lock-finished',
            suggestions: ['Lock items that belong to someone else'],
        },
        {
            title: 'Change how items look',
            text: 'The check is a slot of the completion cell: a star looks like nothing the default draws, so `onRenderCheck` draws one. The name keeps its default and is handed one more class, so finished names fade as well as strike through.',
            example: 'custom-check',
            suggestions: ['Draw a green tick in a circle instead of a star', 'Show finished names in italics'],
        },
        {
            title: 'A command on an item',
            text: 'A hook on the `cells` service adds commands to a cell, shown while the row is under the pointer. Point at an item with no owner and click Assign to me: the owner is set and saved.',
            example: 'item-command',
            suggestions: ['Add Clear the owner to items that have one', 'Add a command that moves the due date a week later'],
        },
    ],
}
