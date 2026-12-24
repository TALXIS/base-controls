import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Ribbon',
    lead: 'The buttons above your page: commands and menus that show they are busy and always fit.',
    iconName: 'Ribbon',
    imports: "import { Ribbon, IRibbonCommand } from '@talxis/frontend'",
    knowledge: ['ribbon', 'dataset-control', 'extending'],
    usedIn: ['Store openings', 'Service visits', 'Office move plan'],
    sections: [
        {
            title: 'Commands and menus',
            text: 'List your commands in code. One that is still running greys out, so nobody sends twice.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'Northwind waits for this quote. Send it: the command greys out until it has gone.', do: 'click', target: 'text:Send quote', pause: 2200 },
                    { say: 'It is on its way.', do: 'show', target: 'text:Sent to Northwind', pause: 1400 },
                    { say: 'Keep a copy for the files. Download is a menu.', do: 'click', target: 'text:Download', pause: 1000 },
                    { say: 'Keep a copy for the files. Download is a menu.', do: 'click', target: 'text:As PDF', pause: 600 },
                    { say: 'The PDF is on the card.', do: 'show', target: 'text:Q-1042.pdf', pause: 1800 },
                ],
            },
            suggestions: ['Add a Delete command at the end', 'Add an Email option to the Download menu'],
        },
        {
            title: 'Fits any width',
            text: 'What does not fit moves into a menu, so the same commands work on a phone.',
            example: 'full-bar',
            demo: {
                steps: [
                    { say: 'Six commands with room to spare. Now make the card as narrow as a phone.', do: 'drag', target: '.ms-Slider-thumb', by: { x: -230, y: 0 }, pause: 1400 },
                    { say: 'What no longer fits waits behind the three dots. Archive stays greyed out.', do: 'click', target: '.ms-CommandBar-overflowButton', pause: 2200 },
                    { say: 'Commands run from there as usual: renew the contract.', do: 'click', target: 'text:Renew for a year', pause: 600 },
                    { say: 'Commands run from there as usual: renew the contract.', do: 'show', target: 'text:Renewed for a year.', pause: 1800 },
                ],
            },
            suggestions: ['Keep Delete out of the overflow menu', 'Disable Delete and say why in a tooltip'],
        },
        {
            title: 'Commands for the selection',
            text: 'Above a grid, the commands follow the rows the user ticks.',
            example: 'selected-records',
            demo: {
                steps: [
                    { say: 'Two invoices are ticked. One is a draft, so the ribbon offers to send it.', do: 'show', target: 'text:Send 1 invoice', pause: 1600 },
                    { say: 'Tick the Northwind draft too, and the command counts it.', do: 'click', target: 'cell:INV-2039/__checkbox__virtual', pause: 1400 },
                    { say: 'Send both at once.', do: 'click', target: 'text:Send 2 invoices', pause: 1400 },
                    { say: 'All three are sent now, so the next step is to mark them as paid.', do: 'show', target: 'text:Mark 3 as paid', pause: 2200 },
                ],
            },
            suggestions: ['Add a command that deletes the selected drafts', 'Hide the Refresh command'],
        },
    ],
}
