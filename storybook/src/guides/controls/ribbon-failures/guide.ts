import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'When something fails',
    lead: 'A failing command never breaks the ribbon: the user is told, the rest carries on.',
    iconName: 'ErrorBadge',
    imports: "import { Ribbon, IRibbonCommand, IRibbonComponents } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'A command that throws',
            text: 'A command that throws shows its error in a dialog, and the ribbon carries on.',
            example: 'dialog',
            demo: {
                steps: [
                    { say: 'Pay INV-2041. The bank refuses, and the error opens in a dialog: close it to go on.', do: 'click', target: 'text:Pay now', pause: 1600 },
                    { say: 'The ribbon carries on: Approve still works.', do: 'click', target: 'text:Approve', pause: 600 },
                    { say: 'The ribbon carries on: Approve still works.', do: 'show', target: 'text:Invoice INV-2041: Approved', pause: 1800 },
                ],
            },
            suggestions: ['Disable Pay now until the invoice is approved', 'Say which invoice could not be paid'],
        },
        {
            title: 'Failures in the page',
            text: 'Show failures where your page wants them, such as bars you can close.',
            example: 'in-page',
            demo: {
                steps: [
                    { say: 'Charge the card: the bank declines it.', do: 'click', target: 'text:Charge the card', pause: 1500 },
                    { say: 'Send to the warehouse fails too: both failures stay listed.', do: 'click', target: 'text:Send to the warehouse', pause: 1500 },
                    { say: 'The rest still works.', do: 'click', target: 'text:Reserve stock', pause: 1500 },
                    { say: 'Close a failure when it is handled.', do: 'click', target: '.ms-MessageBar-dismissal', pause: 2000 },
                ],
            },
            suggestions: ['Close each failure on its own after ten seconds', 'Show how many failures are open next to the order status'],
        },
        {
            title: 'Commands that cannot load',
            text: 'When the commands cannot load, the ribbon offers Try again in their place.',
            example: 'load',
            demo: {
                steps: [
                    { say: 'The server is down, so the ribbon offers Try again instead of commands.', do: 'show', target: 'text:Try again', pause: 1400 },
                    { say: 'Try again while it is still down: the same answer.', do: 'click', target: 'text:Try again', pause: 1400 },
                    { say: 'Now the server is back.', do: 'click', target: 'text:The server answers', pause: 800 },
                    { say: 'Try again, and the commands load.', do: 'click', target: 'text:Try again', pause: 2000 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Show a shorter message when the server does not answer'],
        },
    ],
}
