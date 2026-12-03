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
            text: '`onLoad` returns the commands, here after a short wait. A command with `commands` is a menu, and `icon.only` shows the icon alone with the label as its tooltip. Click Send invoice: it is greyed out until it finishes.',
            example: 'basics',
            suggestions: ['Add a Delete command at the end', 'Add an Email option to the Download menu'],
        },
        {
            title: 'When the commands do not fit',
            text: 'The ribbon fits its width: what does not fit goes into the overflow menu at the end. A command can be `disabled`, with a `tooltip` that says why. Open the overflow menu, and point at Archive.',
            example: 'full-bar',
            suggestions: ['Keep Delete out of the overflow menu', 'Disable Delete with a reason'],
        },
        {
            title: 'Commands for the selected records',
            text: '`DatasetControl.Ribbon` loads its commands again whenever the selection changes, and adds Refresh. Tick a draft and a sent invoice to see both commands, then run one: the invoices save and the commands follow.',
            example: 'selected-records',
            suggestions: ['Add a command that deletes the selected drafts', 'Hide the Refresh command'],
        },
    ],
}
