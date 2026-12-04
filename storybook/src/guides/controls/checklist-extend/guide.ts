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
                steps: [
                    { say: 'The bank accounts are reconciled, so the item is locked. Try to rename it.', do: 'doubleClick', target: 'cell:Reconcile the bank accounts/name', pause: 1800 },
                    { say: 'To fix it, untick it first.', do: 'click', target: 'cell:Reconcile the bank accounts/completed', pause: 900 },
                    { say: 'Now the name edits.', do: 'doubleClick', target: 'cell:Reconcile the bank accounts/name', pause: 500 },
                    { say: 'Now the name edits.', do: 'type', text: 'Reconcile the bank and card accounts', pause: 300 },
                    { say: 'Now the name edits.', do: 'press', text: 'Enter', pause: 1000 },
                    { say: 'Tick it again and it is locked once more.', do: 'click', target: 'cell:Reconcile the bank and card accounts/completed', pause: 2200 },
                ],
            },
            suggestions: ['Lock items that belong to someone else'],
        },
        {
            title: 'Change how items look',
            text: 'A slot draws the check as a star, and finished names fade.',
            example: 'custom-check',
            demo: {
                steps: [
                    { say: 'Finished The Remains of the Day? Star it and the title fades.', do: 'click', target: 'cell:The Remains of the Day/completed', pause: 1800 },
                    { say: 'Things Fall Apart is read too.', do: 'click', target: 'cell:Things Fall Apart/completed', pause: 1800 },
                    { say: 'Starred the wrong one? Click again and the title comes back.', do: 'click', target: 'cell:Things Fall Apart/completed', pause: 2200 },
                ],
            },
            suggestions: ['Draw a green tick in a circle instead of a star', 'Show finished names in italics'],
        },
        {
            title: 'A command on an item',
            text: 'A cell hook adds Assign to me to items with no owner.',
            example: 'item-command',
            demo: {
                steps: [
                    { say: 'Two bugs have no owner. Point at the export bug.', do: 'hover', target: 'cell:Export drops the last row/owner', pause: 700 },
                    { say: 'Assign it to yourself in one click.', do: 'click', target: 'text:Assign to me', pause: 1800 },
                    { say: 'The dark mode bug as well.', do: 'hover', target: 'cell:Dark mode hides the logo/owner', pause: 700 },
                    { say: 'The dark mode bug as well.', do: 'click', target: 'text:Assign to me', pause: 1800 },
                    { say: 'Bugs with an owner offer no command.', do: 'hover', target: 'cell:Search ignores accents/owner', pause: 2000 },
                ],
            },
            suggestions: ['Add Clear the owner to items that have one', 'Add a command that moves the due date a week later'],
        },
    ],
}
