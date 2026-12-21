import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Commands that follow state',
    lead: 'Commands that follow your state, lock when needed and report as they run.',
    iconName: 'Sync',
    imports: "import { Ribbon, IRibbon, IRibbonCommand } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Commands per status',
            text: 'Reload the commands when your state changes, so each status gets its own.',
            example: 'reload',
            demo: {
                steps: [
                    { say: 'Follow INV-2041 from draft to paid. A draft can only be sent.', do: 'click', target: 'text:Send', pause: 1200 },
                    { say: 'Sent: the ribbon reloads with what a sent invoice allows.', do: 'click', target: 'text:Mark as paid', pause: 1200 },
                    { say: 'Paid: only Start again is left.', do: 'click', target: 'text:Start again', pause: 1200 },
                    { say: 'A draft again, and Send is back.', do: 'show', target: 'text:Send', pause: 1800 },
                ],
            },
            suggestions: ['Disable every command while the invoice is paid', 'Add a tooltip to each command'],
        },
        {
            title: 'Lock the ribbon',
            text: 'Grey out every command at once while the user may not act.',
            example: 'disabled',
            demo: {
                steps: [
                    { say: 'A colleague is editing the page, so Publish does nothing.', do: 'click', target: 'text:Publish', pause: 1400 },
                    { say: 'They have finished. Switch the lock off.', do: 'click', target: 'button[role=switch]', pause: 1000 },
                    { say: 'The same commands work at once.', do: 'click', target: 'text:Publish', pause: 600 },
                    { say: 'The same commands work at once.', do: 'show', target: 'text:Last command: Publish', pause: 1800 },
                ],
            },
            suggestions: ['Keep Save working while the page is locked', 'Show who is editing the page next to the toggle'],
        },
        {
            title: 'Show what is running',
            text: 'The ribbon tells your page when each command starts and ends.',
            example: 'running',
            demo: {
                steps: [
                    { say: 'Order SO-1187 is packed. Booking a courier takes a while…', do: 'click', target: 'text:Book a courier', pause: 400 },
                    { say: '…so print the labels meanwhile. The bar lists both.', do: 'click', target: 'text:Print labels', pause: 1000 },
                    { say: 'And email the customer.', do: 'click', target: 'text:Email the customer', pause: 1000 },
                    { say: 'Each one writes a line as it finishes.', do: 'show', target: 'text:Book a courier: done', pause: 2200 },
                ],
            },
            suggestions: ['Show how long each command took', 'Lock the whole ribbon while the courier is being booked'],
        },
    ],
}
