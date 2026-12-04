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
                    { say: 'Your own button moves the control to the next page.', do: 'click', target: 'text:Next page' },
                    { say: 'The summary reads the page from the runtime.', do: 'show', target: 'text:page 2 of 4' },
                    { say: 'Another button searches the control for Contoso.', do: 'click', target: 'text:Find Contoso' },
                    { say: 'Its search box and pages follow: three shipments on one page.', do: 'show', target: 'text:page 1 of 1' },
                    { say: 'Switch its view from outside.', do: 'click', target: 'text:Delayed only', pause: 2000 },
                    { say: 'A new runtime loads the view, and the summary follows it.', do: 'show', target: 'text:Delayed shipments, page', pause: 2500 },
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
                    { say: 'Start with an empty log.', do: 'click', target: 'text:Clear', pause: 800 },
                    { say: 'Reload destroys every runtime and loads new ones.', do: 'click', target: 'text:Reload', pause: 2500 },
                    { say: 'The ribbon and the grid are ready first, then the dataset control.', do: 'show', target: '[aria-label="Event log"]', pause: 3000 },
                    { say: 'Clear the log again.', do: 'click', target: 'text:Clear', pause: 800 },
                    { say: 'Refresh loads new data into the same grid.', do: 'click', target: 'text:Refresh', pause: 2000 },
                    { say: 'One line: the grid kept its runtime.', do: 'show', target: '[aria-label="Event log"]', pause: 2500 },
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
                    { say: 'Click a person in the grid.', do: 'click', target: 'cell:Marta Nowak/role' },
                    { say: 'The card follows the grid\'s row clicks.', do: 'show', target: '[aria-label="Employee card"]' },
                    { say: 'Click another person.', do: 'click', target: 'cell:Chloé Martin/role' },
                    { say: 'The card follows again.', do: 'show', target: '[aria-label="Employee card"]', pause: 2000 },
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
                    { say: 'Pack the two ticked orders.', do: 'click', target: 'text:Pack 2 orders', pause: 600 },
                    { say: 'Your code runs under the control\'s spinner.', do: 'show', target: 'text:Packing 2 orders', pause: 1200 },
                    { say: 'The notification says how it went.', do: 'show', target: 'text:Packed 2 orders', pause: 2500 },
                ],
            },
            suggestions: ['Ask "Pack these orders?" before packing them', 'Add a button that marks the selected orders as shipped'],
        },
    ],
}
