import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'A control of your own',
    lead: 'Build your own control on the same base as the library\'s grids, maps and ribbons. Its state and logic live in a class that extends `Runtime`, and `RuntimeHost` draws it: a placeholder while it loads, an error with Try again when loading fails, a spinner over it while it works, and your component once it is ready.',
    iconName: 'Processing',
    imports: "import { Runtime, RuntimeHost, useRuntime } from '@talxis/base-controls'",
    knowledge: ['runtime', 'extension-model'],
    sections: [
        {
            title: 'A control that loads before it draws',
            text: 'The runtime loads what the control needs in `onInit`, and `RuntimeHost` shows a placeholder until it is done. The component inside reads the runtime with `useRuntime`. Pick another store, or press Load again: `remount` makes a new runtime that loads again.',
            example: 'loads',
            suggestions: ['Show the forecast as a bar for each day of the week', 'Show the store\'s name above the forecast'],
        },
        {
            title: 'When loading fails',
            text: 'When `onInit` throws, the host shows what went wrong with Try again, which makes a new runtime. The service starts down here: switch the toggle off and press Try again. Switch it on and press Load again to see it fail once more.',
            example: 'fails',
            suggestions: ['Try again on its own after five seconds', 'Say when the service last answered'],
        },
        {
            title: 'Work under a spinner',
            text: '`execute` covers the control with a spinner while an action runs, and shows what it threw in an error dialog, which outside Power Apps is the browser\'s alert. `RuntimeNotificationBar` shows the control\'s own messages. Press Send to Marta Nowak, then tick the box and send again.',
            example: 'execute',
            suggestions: ['Ask "Send to Marta Nowak?" before sending', 'Add a second button that sends to every store manager'],
        },
        {
            title: 'Change what it shows while it loads or fails',
            text: '`RuntimeHost` takes slots for what it draws itself. Here the placeholder says what it is waiting for, and a failure is a bar on one line. Switch the toggle on and press Load again.',
            example: 'looks',
            suggestions: ['Show a progress bar in place of the spinner', 'Show the failure as a warning, not an error'],
        },
    ],
}
