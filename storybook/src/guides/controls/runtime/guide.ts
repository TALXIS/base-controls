import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Runtime',
    lead: 'Every control here, from the dataset control and the grid to the ribbon, task grid, Gantt, checklist, form and map, runs on a runtime: one object for each time it loads, holding its state and logic. `onSetup` and `onReady` hand it to you, so your page can call the control, follow what it does and reach the controls inside it. To change what a control decides, see Customise: Hooks and Modules. To build a control of your own on a runtime, see A control of your own.',
    iconName: 'SyncStatus',
    imports: "import { DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'",
    knowledge: ['runtime', 'dataset-control', 'grid', 'extension-model'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Drive a control from your page',
            text: '`onSetup` hands you the control each time it loads; keep the latest. Its parts, such as `pagination` and `quickFind`, are the ones drawn inside it. Press Find Contoso, then Next page, then Show delayed: the search box, the pages and the summary follow.',
            example: 'drive',
            suggestions: ['Add a Previous page button', 'Show how many shipments the view holds beside the page number'],
        },
        {
            title: 'Follow it in an event log',
            text: 'Each runtime goes from `initializing` to `rendering` to `ready`, and the dataset control is ready only once the grid and the ribbon inside it are. Press Reload: every runtime is destroyed and a new one loads. Then press Refresh, or sort a column from its menu: the same grid loads new data.',
            example: 'events',
            suggestions: ['Log when the loading spinner is shown and hidden', 'Log the page number each time the grid loads data'],
        },
        {
            title: 'Reach the controls inside it',
            text: 'The grid inside a dataset control is a runtime of its own, and one of the control\'s `parts`. `parts.observe` hands you every grid the control draws. Click a shipment to see it beside the list, then pick Delayed shipments: a new grid loads, and clicks still reach the panel.',
            example: 'children',
            suggestions: ['Show the selected shipments beside the list in place of the clicked one', 'Highlight the clicked shipment\'s row'],
        },
        {
            title: 'Each control fails on its own',
            text: 'When a load throws, the control shows what went wrong with Try again, and its status is `failed`. Switch Tracking off and press Reload: only the grid fails, and the search and paging still work. Switch it on and press Try again. Then do the same with Shipments: the whole control fails.',
            example: 'failures',
            suggestions: ['Try again on its own after five seconds', 'Show the failure as a warning bar above the list'],
        },
        {
            title: 'Run work under its spinner',
            text: '`execute` covers the control with a spinner while your code runs, and shows what it throws in an error dialog, which outside Power Apps is the browser\'s alert. `notifications` shows a message in the control. Tick two shipments that are not delivered and mark them, then try one that is.',
            example: 'execute',
            suggestions: ['Ask "Mark these shipments as delivered?" before marking them', 'Add a button that marks the selected shipments as delayed'],
        },
    ],
}
