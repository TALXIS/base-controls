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
                highlights: [{ target: 'text:Send', label: 'All a draft allows' }],
                steps: [
                    { say: 'A draft can only be sent.', do: 'click', target: 'text:Send', pause: 1500 },
                    { say: 'Sent: the ribbon reloads with what a sent invoice allows.', do: 'click', target: 'text:Mark as paid', pause: 1500 },
                    { say: 'Paid: only Start again is left.', do: 'show', target: 'text:Start again', pause: 2000 },
                ],
            },
            suggestions: ['Disable every command while the invoice is paid', 'Add a tooltip to each command'],
        },
        {
            title: 'Lock the ribbon',
            text: 'Grey out every command at once while the user may not act.',
            example: 'disabled',
            demo: {
                highlights: [{ target: 'text:Publish', label: 'Locked while someone edits' }],
                steps: [
                    { say: 'Someone else is editing, so every command is greyed out.', do: 'show', target: 'text:Insert' },
                    { say: 'They are done: switch the lock off.', do: 'click', target: 'button[role=switch]', pause: 1200 },
                    { say: 'The same commands work at once.', do: 'click', target: 'text:Publish', pause: 2000 },
                ],
            },
            suggestions: ['Keep Save working while the page is locked', 'Show who is editing the page next to the toggle'],
        },
        {
            title: 'Show what is running',
            text: 'The ribbon tells your page when each command starts and ends.',
            example: 'running',
            demo: {
                highlights: [{ target: 'text:Book a courier', label: 'Takes three seconds' }],
                steps: [
                    { say: 'Booking a courier takes a while…', do: 'click', target: 'text:Book a courier', pause: 400 },
                    { say: '…so print the labels meanwhile: the bar lists both.', do: 'click', target: 'text:Print labels', pause: 1200 },
                    { say: 'Each one writes a line as it finishes.', do: 'show', target: '.ms-ProgressIndicator', pause: 3000 },
                ],
            },
            suggestions: ['Show how long each command took', 'Lock the whole ribbon while the courier is being booked'],
        },
    ],
}
