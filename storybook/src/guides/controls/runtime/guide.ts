import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Runtime',
    lead: 'Every control runs on a runtime: an object your page can hold, call and watch.',
    iconName: 'SyncStatus',
    imports: "import { DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'",
    knowledge: ['runtime', 'dataset-control', 'grid', 'extension-model'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Drive it from your page',
            text: 'Your own buttons can page, search and switch the views of a control they hold.',
            example: 'drive',
            demo: {
                highlights: [{ target: 'text:page 1 of 4', label: 'Read from the runtime' }],
                steps: [
                    { say: 'The toolbar above is yours, not the control\'s. Next page:', do: 'click', target: 'text:Next page', pause: 1000 },
                    { say: 'The control moves on, and your summary reads its page back.', do: 'show', target: 'text:page 2 of 4', pause: 1400 },
                    { say: 'Contoso calls about its parcels. Find Contoso searches the control.', do: 'click', target: 'text:Find Contoso', pause: 1000 },
                    { say: 'Its own search box fills in, and three shipments fit on one page.', do: 'show', target: 'text:page 1 of 1', pause: 1600 },
                    { say: 'Then the morning check: switch its view from outside.', do: 'click', target: 'text:Delayed only', pause: 1600 },
                    { say: 'A new runtime loads the view, and your summary follows it.', do: 'show', target: 'text:Delayed shipments, page', pause: 2000 },
                ],
            },
            suggestions: ['Add a Previous page button', 'Show how many shipments the view holds beside the page number'],
        },
        {
            title: 'Watch its lifecycle',
            text: 'Every runtime reports each step of its load, and waits for the controls inside it.',
            example: 'events',
            demo: {
                steps: [
                    { say: 'What happens when a control reloads? Clear the log and watch.', do: 'click', target: 'text:Clear', pause: 600 },
                    { say: 'What happens when a control reloads? Clear the log and watch.', do: 'click', target: 'text:Reload', pause: 2400 },
                    { say: 'Every runtime is rebuilt: the ribbon and the grid are ready before their host.', do: 'show', target: '[aria-label="Event log"]', pause: 2600 },
                    { say: 'Now compare a refresh.', do: 'click', target: 'text:Clear', pause: 600 },
                    { say: 'Now compare a refresh.', do: 'click', target: 'text:Refresh', pause: 1800 },
                    { say: 'One line: new data, same grid, nothing rebuilt.', do: 'show', target: '[aria-label="Event log"]', pause: 2200 },
                ],
            },
            suggestions: ['Log when the loading spinner is shown and hidden', 'Log the page number each time the grid loads data'],
        },
        {
            title: 'Reach the controls inside',
            text: 'Reach the grid inside a dataset control and follow the rows the user clicks.',
            example: 'children',
            demo: {
                steps: [
                    { say: 'The card is your own component. It listens to the grid inside the control.', do: 'show', target: '[aria-label="Employee card"]', pause: 1400 },
                    { say: 'Click a person…', do: 'click', target: 'cell:Marta Nowak/role', pause: 1600 },
                    { say: '…and the card shows who they are and since when.', do: 'show', target: '[aria-label="Employee card"]', pause: 1400 },
                    { say: 'Another click, another person.', do: 'click', target: 'cell:Chloé Martin/role', pause: 1800 },
                ],
            },
            suggestions: ['Show the people the user ticks in place of the clicked one', 'Highlight the clicked person\'s row'],
        },
        {
            title: 'Fail on its own',
            text: 'A control that fails to load shows Try again in its place; the rest keeps working.',
            example: 'failures',
            demo: {
                highlights: [{ target: 'text:failed', label: 'Status from the runtime' }],
                steps: [
                    { say: 'The rates service is down, so only the grid failed. Bring it back.', do: 'click', target: 'text:Exchange rates', pause: 1000 },
                    { say: 'Try again loads the grid alone.', do: 'click', target: 'text:Try again', pause: 1500 },
                    { say: 'The grid is ready; the dataset control never reloaded.', do: 'show', target: '[aria-label="Grid status"]', pause: 2000 },
                    { say: 'Now take the invoice service down.', do: 'click', target: 'text:Invoice service', pause: 800 },
                    { say: 'Reload: this time the whole control fails.', do: 'click', target: 'text:Reload', pause: 1500 },
                    { say: 'Its status says failed, and the grid is not drawn.', do: 'show', target: '[aria-label="Dataset control status"]', pause: 2500 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Show a failed load of the invoices as a message bar with Try again'],
        },
        {
            title: 'Work under its spinner',
            text: 'Your code runs under the control\'s spinner, and a message says how it went.',
            example: 'execute',
            demo: {
                steps: [
                    { say: 'Two orders are ticked for the 14:00 courier. Pack them.', do: 'click', target: 'text:Pack 2 orders', pause: 300 },
                    { say: 'Your code runs under the control\'s spinner, with your words.', do: 'show', target: 'text:Packing 2 orders', pause: 1200 },
                    { say: 'Done: both read Packed, and your notification confirms the pickup.', do: 'show', target: 'text:Packed 2 orders', pause: 1800 },
                    { say: 'The ticks are cleared, so there is nothing left to pack.', do: 'show', target: 'text:Pack orders', pause: 1600 },
                ],
            },
            suggestions: ['Ask "Pack these orders?" before packing them', 'Add a button that marks the selected orders as shipped'],
        },
    ],
}
