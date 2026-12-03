import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Ribbon',
    lead: 'A command bar whose commands your code loads. It shows a placeholder while they load, opens menus, greys out a command while it runs and moves what does not fit into an overflow menu. Inside a `DatasetControl`, use `DatasetControl.Ribbon` for commands on the selected records.',
    iconName: 'Ribbon',
    imports: "import { Ribbon, IRibbonCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'dataset-control', 'extension-model'],
    usedIn: ['Store openings', 'Trip planner', 'Office move plan'],
    sections: [
        {
            title: 'Commands and menus',
            text: '`onLoad` returns the commands, here after a short wait. A command with `commands` is a menu, and `icon.only` shows the icon alone. Click Send invoice: it is greyed out until it finishes.',
            example: 'basics',
            suggestions: ['Add a Delete command at the end', 'Add an Email option to the Download menu'],
        },
        {
            title: 'Commands that follow your state',
            text: 'The ribbon loads its commands once. Keep the `IRibbon` from `onSetup` and call `reload()` when what they depend on changes. Click Send, then Mark as paid.',
            example: 'reload',
            suggestions: ['Disable every command while the invoice is paid', 'Add a tooltip to each command'],
        },
        {
            title: 'Commands for the selected records',
            text: '`DatasetControl.Ribbon` loads its commands again whenever the selection changes, and adds Refresh, Save and Discard changes. Tick a draft and a sent invoice to see both commands.',
            example: 'selected-records',
            suggestions: ['Add a command that deletes the selected drafts', 'Hide the Refresh command'],
        },
        {
            title: 'Add a command to a ribbon you did not write',
            text: 'A hook on `hooks.commands` changes the commands after `onLoad`. Here the `DatasetControl` adds Export to CSV next to the built-in Refresh. Click it to see the file it makes.',
            example: 'hooks',
            suggestions: ['Put Export first', 'Export only the selected invoices'],
        },
        {
            title: 'Change how the commands look',
            text: 'The `components` slots draw the bar and the placeholder. Here they show every command as an icon and draw a shorter placeholder while the commands load.',
            example: 'icon-only',
            suggestions: ['Line the commands up on the right', 'Show a spinner while the commands load'],
        },
    ],
}
