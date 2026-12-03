import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Commands that follow state',
    lead: 'The ribbon keeps its commands until you ask for new ones. Reload them when your state changes, switch the whole ribbon off while the user may not act, and let it tell the user when a command fails.',
    iconName: 'Sync',
    imports: "import { Ribbon, IRibbon, IRibbonCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Reload the commands when your state changes',
            text: 'Keep the `IRibbon` from `onSetup` and call `reload()` when what the commands depend on changes. Click Send, then Mark as paid, then Start again.',
            example: 'reload',
            suggestions: ['Disable every command while the invoice is paid', 'Add a tooltip to each command'],
        },
        {
            title: 'Switch the ribbon off',
            text: 'The `disabled` prop greys out every command, menus included, without loading them again. Turn the toggle off and the commands work.',
            example: 'disabled',
            suggestions: ['Keep Save working while the page is locked', 'Show who is editing the page next to the toggle'],
        },
        {
            title: 'When a command fails',
            text: 'A command that throws shows its error in a dialog, and the ribbon carries on. Click Approve, which works, then Pay now, which fails.',
            example: 'failure',
            suggestions: ['Disable Pay now until the invoice is approved', 'Say which invoice could not be paid'],
        },
    ],
}
