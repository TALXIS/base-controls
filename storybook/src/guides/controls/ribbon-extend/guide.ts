import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Extend it',
    lead: 'Add commands, restyle the bar from its defaults and put any UI in a menu.',
    iconName: 'Puzzle',
    imports: "import { Ribbon, IRibbonCommand, IRibbonComponents, RibbonUiCommandBarComponents, IUiCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model', 'dataset-control'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'A command of your own',
            text: 'Add a command to a ribbon another part of the app owns.',
            example: 'hooks',
            demo: {
                steps: [
                    { say: 'The grid\'s ribbon brings Refresh. Your hook adds Export to CSV beside it.', do: 'show', target: 'text:Export to CSV', pause: 1400 },
                    { say: 'Run it. It reads the rows straight from the grid\'s provider.', do: 'click', target: 'text:Export to CSV', pause: 400 },
                    { say: 'Seven invoices, ready for a spreadsheet.', do: 'show', target: 'text:Invoice,Customer,Amount', pause: 2200 },
                ],
            },
            suggestions: ['Put Export first', 'Export only the selected invoices'],
        },
        {
            title: 'Icons only',
            text: 'Call the bar\'s default with one prop changed: every command as an icon.',
            example: 'icon-only',
            demo: {
                steps: [
                    { say: 'One changed prop draws every command as an icon. Point at one.', do: 'hover', target: 'button[aria-label="Archive"]', pause: 1600 },
                    { say: 'Its label becomes the tooltip, and a click runs it as before.', do: 'click', target: 'button[aria-label="Archive"]', pause: 800 },
                    { say: 'Its label becomes the tooltip, and a click runs it as before.', do: 'show', target: 'text:last command: Archive', pause: 1200 },
                    { say: 'Escape puts the tooltip away.', do: 'press', text: 'Escape', pause: 1000 },
                ],
            },
            suggestions: ['Line the commands up on the right', 'Show a spinner while the commands load'],
        },
        {
            title: 'Menus of your own',
            text: 'Put any UI in a command\'s menu: a colour picker, a calendar.',
            example: 'menus',
            demo: {
                steps: [
                    { say: 'The Leeds opening is now urgent. Colour opens a swatch picker.', do: 'click', target: 'text:Colour', pause: 900 },
                    { say: 'Pick red, and the task follows.', do: 'click', target: '.ms-ContextualMenu button[title="Red"]', pause: 1200 },
                    { say: 'It is also late. Due date opens a calendar.', do: 'click', target: 'text:Due date', pause: 900 },
                    { say: 'Move it to the 23rd.', do: 'click', target: 'button[aria-label="23, December, 2026"]', pause: 2000 },
                ],
            },
            suggestions: ['Add a Priority menu with High, Normal and Low as a choice group', 'Show the picked colour as the Colour command\'s icon'],
        },
        {
            title: 'The bar on its own',
            text: 'Use the bar alone as a toolbar whose buttons stay pressed.',
            example: 'plain-ui',
            demo: {
                steps: [
                    { say: 'Dress up the sign for the shop window. Bold stays pressed.', do: 'click', target: 'button[aria-label="Bold"]', pause: 1000 },
                    { say: 'Italic too: each button keeps its own state.', do: 'click', target: 'button[aria-label="Italic"]', pause: 1000 },
                    { say: 'Align is a menu that marks the current choice.', do: 'click', target: 'text:Align', pause: 1000 },
                    { say: 'Centre the sign.', do: 'click', target: 'text:Centre', pause: 1800 },
                ],
            },
            suggestions: ['Add Underline', 'Disable the toolbar while the text is read-only'],
        },
    ],
}
