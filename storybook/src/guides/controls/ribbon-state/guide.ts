import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Status and failures',
    lead: 'Offer the right commands at the right time, and tell the user what works and what failed.',
    iconName: 'Sync',
    imports: "import { Ribbon, IRibbon, IRibbonCommand, IRibbonComponents } from '@talxis/frontend'",
    knowledge: ['ribbon', 'extending'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'Commands per status',
            text: 'Show only what makes sense now. The commands change as the record moves on.',
            example: 'reload',
            demo: {
                steps: [
                    { say: 'A draft can only be sent. Send it.', do: 'click', target: 'text:Send', pause: 1600 },
                    { say: 'A sent invoice can be paid or chased. Fabrikam forgot, so remind them.', do: 'click', target: 'text:Send reminder', pause: 1600 },
                    { say: 'That worked: the money is in.', do: 'click', target: 'text:Mark as paid', pause: 1600 },
                    { say: 'Paid, so there is nothing left to send.', do: 'show', target: 'text:Back to draft', pause: 2000 },
                ],
            },
            suggestions: ['Grey out every command while the invoice is paid', 'Add a tooltip to each command'],
        },
        {
            title: 'Show what is running',
            text: 'Slow commands run side by side, and your page knows when each one starts and ends.',
            example: 'running',
            demo: {
                steps: [
                    { say: 'The order is packed. Booking a courier takes a while…', do: 'click', target: 'text:Book a courier', pause: 700 },
                    { say: '…so print the labels meanwhile. The page names both.', do: 'click', target: 'text:Print labels', pause: 2600 },
                    { say: 'The labels are ready first, then the courier.', do: 'show', target: 'text:Done: Book a courier', pause: 2200 },
                ],
            },
            suggestions: ['Show how long each command took', 'Grey out the whole ribbon while the courier is being booked'],
        },
        {
            title: 'A command that fails',
            text: 'The user reads what went wrong, in a dialog or in your page, and carries on.',
            example: 'failure',
            demo: {
                steps: [
                    { say: 'Charge the card: the bank says no, and the page tells the user why.', do: 'click', target: 'text:Charge the card', pause: 2400 },
                    { say: 'The other commands still work, so send an invoice instead.', do: 'click', target: 'text:Send an invoice', pause: 1600 },
                    { say: 'That is settled. Close the message.', do: 'click', target: '.ms-MessageBar-dismissal', pause: 1800 },
                ],
            },
            suggestions: ['Close each message on its own after ten seconds', 'Show the failures in the default dialog'],
        },
        {
            title: 'Commands that cannot load',
            text: 'When the server that knows the commands is away, the user can try again.',
            example: 'load',
            demo: {
                steps: [
                    { say: 'The server is down, so the ribbon says so and offers another try.', do: 'show', target: 'text:Try again', pause: 1800 },
                    { say: 'The server is back.', do: 'click', target: 'button[role=switch]', pause: 900 },
                    { say: 'Try again, and the command is there.', do: 'click', target: 'text:Try again', pause: 1200 },
                    { say: 'It works at once: a fourth invoice today.', do: 'click', target: 'text:New invoice', pause: 1800 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Show a shorter message when the server does not answer'],
        },
    ],
}
