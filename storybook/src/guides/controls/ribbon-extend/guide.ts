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
                highlights: [{ target: 'text:Export to CSV', label: 'Added by your hook' }],
                steps: [
                    { say: 'Refresh is the control\'s own; Export to CSV comes from your hook.', do: 'show', target: 'text:Export to CSV' },
                    { say: 'Run it: the file appears under the grid.', do: 'click', target: 'text:Export to CSV', pause: 2500 },
                ],
            },
            suggestions: ['Put Export first', 'Export only the selected invoices'],
        },
        {
            title: 'Icons only',
            text: 'Call the bar\'s default with one prop changed: every command as an icon.',
            example: 'icon-only',
            demo: {
                highlights: [{ target: 'button[aria-label="Reply"]', label: 'Label moves to the tooltip' }],
                steps: [
                    { say: 'Every command is drawn as its icon.', do: 'show', target: 'button[aria-label="Forward"]' },
                    { say: 'Its label is the tooltip.', do: 'hover', target: 'button[aria-label="Archive"]', pause: 2000 },
                    { say: 'It runs like any command.', do: 'click', target: 'button[aria-label="Archive"]', pause: 1500 },
                ],
            },
            suggestions: ['Line the commands up on the right', 'Show a spinner while the commands load'],
        },
        {
            title: 'Menus of your own',
            text: 'Put any UI in a command\'s menu: a colour picker, a calendar.',
            example: 'menus',
            demo: {
                highlights: [{ target: 'text:Colour', label: 'Opens a colour picker' }, { target: 'text:Due date', label: 'Opens a calendar' }],
                steps: [
                    { say: 'Colour opens a swatch picker.', do: 'click', target: 'text:Colour', pause: 900 },
                    { say: 'Pick red: the card follows.', do: 'click', target: '.ms-ContextualMenu button[title="Red"]', pause: 1200 },
                    { say: 'Due date opens a calendar.', do: 'click', target: 'text:Due date', pause: 900 },
                    { say: 'Pick the 24th.', do: 'click', target: 'button[aria-label="24, December, 2026"]', pause: 2000 },
                ],
            },
            suggestions: ['Add a Priority menu with High, Normal and Low as a choice group', 'Show the picked colour as the Colour command\'s icon'],
        },
        {
            title: 'The bar on its own',
            text: 'Use the bar alone as a toolbar whose buttons stay pressed.',
            example: 'plain-ui',
            demo: {
                highlights: [{ target: 'button[aria-label="Bold"]', label: 'Stays pressed' }],
                steps: [
                    { say: 'Bold stays pressed and the text turns bold.', do: 'click', target: 'button[aria-label="Bold"]', pause: 1200 },
                    { say: 'Align is a menu that marks its choice.', do: 'click', target: 'text:Align', pause: 900 },
                    { say: 'Centre the text.', do: 'click', target: 'text:Centre', pause: 2000 },
                ],
            },
            suggestions: ['Add Underline', 'Disable the toolbar while the text is read-only'],
        },
    ],
}
