import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'A control of your own',
    lead: 'When no control fits, draw your own: the library still loads, searches, saves and reports.',
    iconName: 'Processing',
    imports: "import { DatasetControl, Runtime, RuntimeHost, useDataProviderEvents, useRuntime } from '@talxis/frontend'",
    knowledge: ['own-control', 'extending', 'theming'],
    sections: [
        {
            title: 'A board over your records',
            text: 'Your component draws the records as cards. Views, search and saving come with the library.',
            example: 'board',
            demo: {
                steps: [
                    { say: 'The red city bike needs a chain you do not have. Drag it to Waiting for parts.', do: 'drag', target: 'text:Red city bike', by: { x: 265, y: 30 }, pause: 1800 },
                    { say: 'The chain arrived. The arrow moves the bike on without dragging.', do: 'click', target: '[aria-label="Waiting for parts"] [title="Move on"]', pause: 2000 },
                    { say: 'Ben is on the phone. Search is the library\'s own…', do: 'click', target: 'input', pause: 200 },
                    { say: 'Ben is on the phone. Search is the library\'s own…', do: 'type', text: 'Ben', pause: 300 },
                    { say: '…and only his bikes stay on the board.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: '…and only his bikes stay on the board.', do: 'show', target: 'text:Cargo bike', pause: 2400 },
                ],
            },
            suggestions: ['Show the overdue bikes with a red border', 'Add a lane for bikes that nobody picked up', 'Sort the cards by the promised date'],
        },
        {
            title: 'Loading that can fail',
            text: 'Your runtime loads the data. The library shows a spinner, and an error with Try again.',
            example: 'fails',
            demo: {
                steps: [
                    { say: 'The tracking service is down, and the card says so. Bring it back…', do: 'click', target: '[role=switch]', pause: 800 },
                    { say: '…and press Try again.', do: 'click', target: 'text:Try again', pause: 500 },
                    { say: 'You wrote neither the spinner nor the error.', do: 'show', target: '[role=progressbar]', pause: 1400 },
                    { say: 'And here is the parcel, drawn by your own component.', do: 'show', target: 'text:Out for delivery', pause: 2500 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Show the parcel\'s number above the route'],
        },
        {
            title: 'Work under a spinner',
            text: 'Your action runs under the library\'s spinner, and its message bar says how it went.',
            example: 'execute',
            demo: {
                steps: [
                    { say: 'This invoice is due in three days. Approve it.', do: 'click', target: 'text:Approve', pause: 500 },
                    { say: 'The spinner covers your control, so nobody approves it twice.', do: 'show', target: 'text:Approving…', pause: 1500 },
                    { say: 'Done: the warning is gone, and a message confirms the payment.', do: 'show', target: 'text:INV-2093 is approved and queued for payment.', pause: 2500 },
                ],
            },
            suggestions: ['Add a Reject button that asks for a reason', 'Ask "Approve INV-2093?" before approving'],
        },
        {
            title: 'Your words while it waits and fails',
            text: 'Slots change the spinner\'s text, the load error and where a failed action shows.',
            example: 'looks',
            demo: {
                steps: [
                    { say: 'Here a failed load is a single line. Bring the calendar back…', do: 'click', target: '[role=switch]', pause: 600 },
                    { say: '…and try again.', do: 'click', target: '[data-id="tryAgain"]', pause: 500 },
                    { say: 'The spinner says what it waits for.', do: 'show', target: 'text:Asking the room calendar…', pause: 1500 },
                    { say: 'You need the room at two. Book it…', do: 'click', target: 'text:2:00 PM', pause: 2000 },
                    { say: '…but a colleague was faster, and the card says so.', do: 'show', target: 'text:Someone else booked it', pause: 1800 },
                    { say: 'Close the message. Four o\'clock is fine too.', do: 'click', target: '.ms-MessageBar-dismissal', pause: 700 },
                    { say: 'Close the message. Four o\'clock is fine too.', do: 'click', target: 'text:4:00 PM', pause: 2500 },
                ],
            },
            suggestions: ['Show a progress bar in place of the spinner', 'Show a failed booking as a warning, not an error'],
        },
    ],
}
