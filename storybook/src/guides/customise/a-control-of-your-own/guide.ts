import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'A control of your own',
    lead: 'Build your own control on the library\'s runtime, with its spinner, errors and retry.',
    iconName: 'Processing',
    imports: "import { Runtime, RuntimeHost, useRuntime } from '@talxis/base-controls'",
    knowledge: ['runtime', 'extension-model'],
    sections: [
        {
            title: 'Load before it draws',
            text: 'Your runtime loads the data, and the host shows a placeholder until it is ready.',
            example: 'loads',
            demo: {
                highlights: [{ target: 'text:Footfall forecast', label: 'Your own control' }],
                steps: [
                    { say: 'Pick another store: a new runtime starts to load.', do: 'click', target: 'text:Ghent', pause: 400 },
                    { say: 'The library\'s placeholder shows while it loads.', do: 'show', target: '.ms-Spinner', pause: 1600 },
                    { say: 'Loaded: your component draws Ghent\'s week.', do: 'show', target: 'text:Sat', pause: 1800 },
                    { say: 'Load again: the runtime is made anew.', do: 'click', target: 'button[title="Load again"]', pause: 2600 },
                ],
            },
            suggestions: ['Show the average visitors a day under the busiest day', 'Add a fourth store, Lyon'],
        },
        {
            title: 'Fail and try again',
            text: 'When loading throws, the host shows the library\'s error with Try again.',
            example: 'fails',
            demo: {
                highlights: [{ target: 'text:Try again', label: 'The library\'s error UI' }],
                steps: [
                    { say: 'The tracking service is down, so loading failed.', do: 'show', target: 'text:Try again' },
                    { say: 'Bring the service back…', do: 'click', target: '.ms-Toggle-background', pause: 800 },
                    { say: '…and press Try again: a new runtime loads.', do: 'click', target: 'text:Try again', pause: 600 },
                    { say: 'The placeholder shows while it loads.', do: 'show', target: '.ms-Spinner', pause: 1400 },
                    { say: 'Loaded: the parcel\'s route is drawn.', do: 'show', target: 'text:Out for delivery', pause: 2500 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Show the parcel\'s number above the route'],
        },
        {
            title: 'Work under a spinner',
            text: 'Run an action under the library\'s spinner, and report back in its message bar.',
            example: 'execute',
            demo: {
                highlights: [{ target: 'text:Due on Friday: approve it to pay on time.', label: 'The library\'s message bar' }, { target: 'text:Approve', label: 'Runs under the spinner' }],
                steps: [
                    { say: 'Approve the invoice.', do: 'click', target: 'text:Approve', pause: 500 },
                    { say: 'The library\'s spinner covers your control while it works.', do: 'show', target: 'text:Approving…', pause: 1500 },
                    { say: 'Done: a success message replaces the warning.', do: 'show', target: 'text:Approved', pause: 2500 },
                ],
            },
            suggestions: ['Add a Reject button that asks for a reason', 'Ask "Approve INV-2093?" before approving'],
        },
        {
            title: 'Change how it loads and fails',
            text: 'Slots restyle the placeholder, the load error and failed actions.',
            example: 'looks',
            demo: {
                highlights: [{ target: '.ms-MessageBar', label: 'Your one-line error' }],
                steps: [
                    { say: 'A failed load is a one-line bar here.', do: 'show', target: '.ms-MessageBar' },
                    { say: 'Bring the calendar back and try again.', do: 'click', target: '.ms-Toggle-background', pause: 600 },
                    { say: 'Bring the calendar back and try again.', do: 'click', target: 'text:Try again', pause: 500 },
                    { say: 'Your placeholder says what it waits for.', do: 'show', target: 'text:Asking the room calendar…', pause: 1500 },
                    { say: 'Book 14:00: someone was faster.', do: 'click', target: 'text:14:00', pause: 2000 },
                    { say: 'The failure shows in the card, not in a dialog.', do: 'show', target: 'text:Someone booked', pause: 1500 },
                    { say: 'Book 16:00 instead.', do: 'click', target: 'text:16:00', pause: 2500 },
                ],
            },
            suggestions: ['Show a progress bar in place of the spinner', 'Show a failed booking as a warning, not an error'],
        },
    ],
}
