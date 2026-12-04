import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'When something fails',
    lead: 'A command that throws does not break the ribbon: it tells the user, and the other commands carry on. Show failures where your page wants them, and let the user try again when the commands themselves cannot load.',
    iconName: 'ErrorBadge',
    imports: "import { Ribbon, IRibbonCommand, IRibbonComponents } from '@talxis/base-controls'",
    knowledge: ['ribbon', 'extension-model'],
    usedIn: ['Office move plan', 'Store openings'],
    sections: [
        {
            title: 'A command that fails',
            text: 'A command that throws shows its error in a dialog, and the ribbon carries on. Click Approve, which works, then Pay now, which fails.',
            example: 'dialog',
            suggestions: ['Disable Pay now until the invoice is approved', 'Say which invoice could not be paid'],
        },
        {
            title: 'Failures in the page',
            text: 'The `executeError` slot is handed every failure that has not been closed yet, and `onDismiss` to close one. This one lists them under the commands instead of opening a dialog. Click Charge the card, then Send to the warehouse: both failures stay until you close them, and Reserve stock still works.',
            example: 'in-page',
            suggestions: ['Close each failure on its own after ten seconds', 'Show how many failures are open next to the order status'],
        },
        {
            title: 'Commands that cannot load',
            text: 'When `onLoad` throws, the ribbon shows the error with Try again in place of the commands. Click Try again: it fails while the server does not answer. Tick The server answers and click Try again: the commands load.',
            example: 'load',
            suggestions: ['Try again on its own after five seconds', 'Show a shorter message when the server does not answer'],
        },
    ],
}
