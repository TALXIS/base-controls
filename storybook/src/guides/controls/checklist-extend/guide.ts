import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Checklist',
    title: 'Extend it',
    lead: 'Every grid hook and cell slot works on the checklist.',
    iconName: 'Puzzle',
    imports: "import { Checklist, ChecklistUiNameCellComponents, ICompletionCellComponents, IGrid } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'extension-model'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'Lock finished items',
            text: 'A lock hook stops users editing an item once it is ticked off.',
            example: 'lock-finished',
            demo: {
                highlights: [{ target: 'cell:Reconcile the bank accounts/name', label: 'Done: locked' }],
                steps: [
                    { say: 'Double-click a finished task: nothing opens.', do: 'doubleClick', target: 'cell:Reconcile the bank accounts/name', pause: 1500 },
                    { say: 'Untick it.', do: 'click', target: 'cell:Reconcile the bank accounts/completed', pause: 900 },
                    { say: 'Now it edits.', do: 'doubleClick', target: 'cell:Reconcile the bank accounts/name', pause: 2200 },
                ],
            },
            suggestions: ['Lock items that belong to someone else'],
        },
        {
            title: 'Change how items look',
            text: 'A slot draws the check as a star, and finished names fade.',
            example: 'custom-check',
            demo: {
                highlights: [{ target: 'cell:Piranesi/completed', label: 'A star for the check' }],
                steps: [
                    { say: 'Star a book you have read.', do: 'click', target: 'cell:The Remains of the Day/completed', pause: 2200 },
                ],
            },
            suggestions: ['Draw a green tick in a circle instead of a star', 'Show finished names in italics'],
        },
        {
            title: 'A command on an item',
            text: 'A cell hook adds Assign to me to items with no owner.',
            example: 'item-command',
            demo: {
                highlights: [{ target: 'cell:Export drops the last row/owner', label: 'No owner yet' }],
                steps: [
                    { say: 'Point at a bug with no owner.', do: 'hover', target: 'row:Export drops the last row', pause: 600 },
                    { say: 'Assign it to yourself.', do: 'click', target: 'text:Assign to me', pause: 2200 },
                ],
            },
            suggestions: ['Add Clear the owner to items that have one', 'Add a command that moves the due date a week later'],
        },
    ],
}
