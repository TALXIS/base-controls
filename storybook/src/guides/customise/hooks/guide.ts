import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Hooks',
    lead: 'A hook changes what a control holds or does, where a slot only changes how it looks. The control hands each hook what it has worked out (whether a row is locked, the colours of a cell, the ribbon\'s commands) and the hook changes it in place. Add them in a control\'s `onSetup` with `hooks.<thing>.add(hook)`, and they apply every time the control is drawn. An optional `priority` orders them: a higher number runs later.',
    iconName: 'Plug',
    imports: "import { ClientSideGrid, IGrid } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'grid', 'dataset-control', 'ribbon'],
    usedIn: ['Sales pipeline', 'Store openings', 'Launch checklist'],
    sections: [
        {
            title: 'Lock rows by a rule',
            text: 'The editing module asks its row hooks whether a row is locked and its cell hooks about each cell. Here won and lost deals are locked, all but their Stage, so a deal can be reopened. Double-click Fabrikam\'s Value, then its Stage: set it to Negotiate and the whole deal can be edited again.',
            example: 'lock',
            suggestions: ['Lock deals whose close date is more than 30 days past', 'Lock the Discount of every deal Anna Novak owns'],
        },
        {
            title: 'Check a value as it is typed',
            text: 'A validation hook says whether a value is wrong and why. Set a Discount over 20 and press Enter: the cell is marked, and Save refuses the deal until it is fixed.',
            example: 'validate',
            suggestions: ['Refuse a close date in the past', 'Require a discount of 0 on deals under 10,000'],
        },
        {
            title: 'Decide what opening a record does',
            text: 'A click on a deal\'s name asks the grid to open it. A hook that sets `isHandled` opens it itself, here in a panel, and the provider is not asked.',
            example: 'open',
            suggestions: ['Show the discount and an Edit button in the panel', 'Open won deals in a new browser tab instead'],
        },
        {
            title: 'Colour cells by a rule',
            text: 'A theme hook is handed a theme builder for every cell. Tint it to colour the cell: here won deals are green and close dates that have passed are red.',
            example: 'colour',
            suggestions: ['Colour deals over 40,000 in purple', 'Make lost deals grey'],
        },
        {
            title: 'Change the ribbon\'s commands',
            text: 'The ribbon hands its hooks every command, its built-in ones too. Reach it as a part from the control\'s `onSetup`: here Refresh becomes an icon and Export downloads the deals as a CSV file.',
            example: 'ribbon',
            suggestions: ['Put Export first and give it a menu with CSV and Excel', 'Leave Export out while there are unsaved changes'],
        },
        {
            title: 'Take a hook off again',
            text: '`add` returns a function that takes the hook off again. Most controls apply hooks when they next draw, so ask the cells to draw again after a change. Switch the highlight on and off.',
            example: 'remove',
            suggestions: ['Let the user type the amount above which deals are highlighted', 'Highlight the whole row, not only the value'],
        },
    ],
}
