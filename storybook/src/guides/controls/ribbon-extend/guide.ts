import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Extend it',
    lead: 'Add commands to a ribbon another part of the app owns, change how the bar draws by calling its defaults with new props, put any UI in a command\'s menu, or draw the same command bar from your own state.',
    iconName: 'Puzzle',
    imports: "import { Ribbon, IRibbonCommand, IRibbonComponents, RibbonUiCommandBarComponents, IUiCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model', 'dataset-control'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'Add a command to a ribbon you did not write',
            text: 'A hook on `hooks.commands` changes the commands after `onLoad`. Here the `DatasetControl` adds Export to CSV next to the built-in Refresh. Click it to see the file it makes.',
            example: 'hooks',
            suggestions: ['Put Export first', 'Export only the selected invoices'],
        },
        {
            title: 'Change how the commands look',
            text: 'The `components` slots draw the bar and the placeholder. Each calls its default with one prop changed: every command shows as an icon with its label as the tooltip, and the placeholder is shorter while the commands load.',
            example: 'icon-only',
            suggestions: ['Line the commands up on the right', 'Show a spinner while the commands load'],
        },
        {
            title: 'Menus of your own',
            text: 'A command from `onLoad` with an empty `commands` list is a menu. The bar slot calls the default with `onRenderMenu` on two of them, so each opens a picker of your own under the bar\'s button. Pick a colour from Colour and a day from Due date: the card under the ribbon follows.',
            example: 'menus',
            suggestions: ['Add a Priority menu with High, Normal and Low as a choice group', 'Show the picked colour as the Colour command\'s icon'],
        },
        {
            title: 'The command bar on its own',
            text: '`Ribbon.Ui.CommandBar` is the ribbon\'s bar as plain UI: it draws the commands you hand it, with no loading. Here it is a small toolbar whose buttons stay pressed. Click Bold, then pick Centre from Align.',
            example: 'plain-ui',
            suggestions: ['Add Underline', 'Disable the toolbar while the text is read-only'],
        },
    ],
}
