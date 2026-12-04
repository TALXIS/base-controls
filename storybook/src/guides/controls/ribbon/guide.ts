import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Ribbon',
    lead: 'A command bar your code fills: menus, busy commands and an overflow menu that fits any width.',
    iconName: 'Ribbon',
    imports: "import { Ribbon, IRibbonCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'dataset-control', 'extension-model'],
    usedIn: ['Store openings', 'Trip planner', 'Office move plan'],
    sections: [
        {
            title: 'Commands and menus',
            text: 'Commands, menus and icon-only buttons from your code; a running command greys out.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'text:Download', label: 'A menu' }, { target: 'button[aria-label="Print"]', label: 'Icon only' }],
                steps: [
                    { say: 'Download is a menu of two commands.', do: 'click', target: 'text:Download', pause: 800 },
                    { say: 'Pick As PDF: it runs for a second.', do: 'click', target: 'text:As PDF', pause: 1500 },
                    { say: 'Send quote greys out while it runs.', do: 'click', target: 'text:Send quote', pause: 600 },
                    { say: 'Done: the line under the bar says what ran last.', do: 'show', target: 'text:Send quote', pause: 2000 },
                ],
            },
            suggestions: ['Add a Delete command at the end', 'Add an Email option to the Download menu'],
        },
        {
            title: 'Fits any width',
            text: 'What does not fit goes into an overflow menu, and a disabled command says why.',
            example: 'full-bar',
            demo: {
                highlights: [{ target: '.ms-CommandBar-overflowButton', label: 'The rest is in here' }],
                steps: [
                    { say: 'Six commands, room for four: the rest wait in the overflow menu.', do: 'click', target: '.ms-CommandBar-overflowButton', pause: 1200 },
                    { say: 'Archive is disabled, and its tooltip says why.', do: 'hover', target: 'text:Archive', pause: 2500 },
                    { say: 'Version history runs from the menu like any command.', do: 'click', target: 'text:Version history', pause: 2000 },
                ],
            },
            suggestions: ['Keep Delete out of the overflow menu', 'Disable Delete with a reason'],
        },
        {
            title: 'Commands for the selection',
            text: 'Above a grid, the commands follow what is ticked.',
            example: 'selected-records',
            demo: {
                highlights: [{ target: 'text:Send 1 invoice', label: 'For the ticked draft' }, { target: 'text:Mark 1 as paid', label: 'For the ticked sent one' }],
                steps: [
                    { say: 'A draft and a sent invoice are ticked: one command for each.', do: 'show', target: 'text:Send 1 invoice' },
                    { say: 'Tick another draft: the command counts it.', do: 'click', target: 'cell:INV-2039/__checkbox__virtual', pause: 1200 },
                    { say: 'Send both drafts: they turn Sent, and the commands follow.', do: 'click', target: 'text:Send 2 invoices', pause: 2500 },
                ],
            },
            suggestions: ['Add a command that deletes the selected drafts', 'Hide the Refresh command'],
        },
    ],
}
