import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Ribbon',
    lead: 'A command bar your code fills, with menus, busy states and an overflow menu.',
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
                highlights: [{ target: 'button[aria-label="Print"]', label: 'Icon only' }],
                steps: [
                    { say: 'Send quote Q-1042. It takes a second, and the command greys out meanwhile.', do: 'click', target: 'text:Send quote', pause: 500 },
                    { say: 'The line under the bar says what ran last.', do: 'show', target: 'text:last command: Send quote', pause: 1200 },
                    { say: 'The customer wants a PDF too. Download is a menu.', do: 'click', target: 'text:Download', pause: 900 },
                    { say: 'The customer wants a PDF too. Download is a menu.', do: 'click', target: 'text:As PDF', pause: 500 },
                    { say: 'Done, and the line follows.', do: 'show', target: 'text:last command: Download as PDF', pause: 1800 },
                ],
            },
            suggestions: ['Add a Delete command at the end', 'Add an Email option to the Download menu'],
        },
        {
            title: 'Fits any width',
            text: 'What does not fit goes into an overflow menu, and a disabled command says why.',
            example: 'full-bar',
            demo: {
                steps: [
                    { say: 'Six commands, and room for all of them. Now make the page narrower.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -250, y: 0 }, pause: 1200 },
                    { say: 'What no longer fits moves into the overflow menu.', do: 'click', target: '.ms-CommandBar-overflowButton', pause: 1000 },
                    { say: 'Archive is disabled, and its tooltip says why.', do: 'hover', target: 'text:Archive', pause: 2000 },
                    { say: 'The rest run from the menu as usual.', do: 'click', target: 'text:Version history', pause: 600 },
                    { say: 'The rest run from the menu as usual.', do: 'show', target: 'text:Last command: Version history', pause: 1600 },
                ],
            },
            suggestions: ['Keep Delete out of the overflow menu', 'Disable Delete with a reason'],
        },
        {
            title: 'Commands for the selection',
            text: 'Above a grid, the commands follow what is ticked.',
            example: 'selected-records',
            demo: {
                steps: [
                    { say: 'Contoso\'s draft is ticked, so the ribbon offers to send 1 invoice.', do: 'show', target: 'text:Send 1 invoice', pause: 1400 },
                    { say: 'Tick Northwind\'s draft too, and the command counts it.', do: 'click', target: 'cell:INV-2039/__checkbox__virtual', pause: 1200 },
                    { say: 'Send both.', do: 'click', target: 'text:Send 2 invoices', pause: 1200 },
                    { say: 'All three ticked invoices are sent now, so the ribbon offers to mark them paid.', do: 'show', target: 'text:Mark 3 as paid', pause: 2200 },
                ],
            },
            suggestions: ['Add a command that deletes the selected drafts', 'Hide the Refresh command'],
        },
    ],
}
