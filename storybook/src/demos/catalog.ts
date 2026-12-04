import type { IGridExampleFile } from '../grid/GridLivePreview'
import { IDemo, toStoryId } from './demo'
import { useFeatureSwitcher } from './sales-pipeline/useFeatureSwitcher'
import FEATURES from './sales-pipeline/features.json'

const SOURCES = import.meta.glob('./*/app/*', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const ORDERS = import.meta.glob('./*/order.json', { import: 'default', eager: true }) as Record<string, string[]>

/** A demo's files in its order, each taken from its own folder or else from `base`'s. */
const loadFiles = (folder: string, base?: string): IGridExampleFile[] => ORDERS[`./${folder}/order.json`].map(name => {
    const code = SOURCES[`./${folder}/app/${name}`] ?? (base ? SOURCES[`./${base}/app/${name}`] : undefined)
    if (code === undefined) {
        throw new Error(`The demo ${folder} has no file ${name}.`)
    }
    return { name, code }
})

type IDemoDefinition = Omit<IDemo, 'id'> & { group: 'Example apps' }

const define = (definition: IDemoDefinition): IDemo & { group: IDemoDefinition['group'] } => ({
    ...definition,
    id: toStoryId(`${definition.group}/${definition.title}`, definition.title),
})

export const APP_DEMOS = [
    define({
        group: 'Example apps',
        title: 'Store openings',
        pitch: 'A coffee chain\'s new stores: a grid, a map, a form in a panel and a Gantt plan.',
        tagline: 'Grid, form, map and Gantt',
        iconName: 'Shop',
        features: ['Views', 'Inline editing', 'Totals', 'Ribbon commands', 'Form in a panel', 'Gantt chart', 'Map view'],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'DatasetControl.Ribbon', 'LeafletMap', 'Form', 'TaskDatasetControl', 'TaskGrid', 'TaskGantt'],
        files: loadFiles('store-openings'),
        demo: {
            highlights: [
                { target: 'text:1,265', label: 'Live total' },
            ],
            steps: [
                { say: 'Edit a floor area right in the grid.', do: 'doubleClick', target: 'cell:Kraków Kazimierz/floorarea', pause: 400 },
                { say: 'Edit a floor area right in the grid.', do: 'type', text: '260', pause: 300 },
                { say: 'Edit a floor area right in the grid.', do: 'press', text: 'Enter', pause: 700 },
                { say: 'Save it: the total under the grid follows.', do: 'click', target: 'text:Save', pause: 1800 },
                { say: 'Tick a second store: the ribbon offers a command for both.', do: 'click', target: 'cell:Ghent Korenmarkt/__checkbox__virtual', pause: 900 },
                { say: 'Mark both as open: their status turns green.', do: 'click', target: 'text:Mark 2 as open', pause: 1800 },
                { say: 'Click a store: its form opens with an opening plan.', do: 'click', target: 'text:Bologna Santo Stefano', pause: 3000 },
                { say: 'Drag a bar: the task moves and saves.', do: 'drag', target: '.gantt_task_line[data-task-id="bologna-machines"]', by: { x: 60, y: 0 }, pause: 1800 },
                { say: 'Back to the list, then switch to the map view.', do: 'press', text: 'Escape', pause: 600 },
                { say: 'Back to the list, then switch to the map view.', do: 'click', target: 'text:All stores', pause: 500 },
                { say: 'Back to the list, then switch to the map view.', do: 'click', target: 'text:On the map', pause: 2000 },
                { say: 'Every store is a pin. Click one for its details.', do: 'click', target: '.leaflet-marker-icon', pause: 2500 },
            ],
        },
        suggestions: [
            'Add a "Budget" currency column with a total under it',
            'Colour the rows of stores opening in the next 30 days',
            'Add a view "Opening soon" with the stores that open in the next three months',
            'Add a view "By country" that groups the stores by country, with each country\'s floor area summed',
        ],
        knowledge: ['dataset-control', 'grid', 'map', 'form', 'data-providers'],
    }),
    define({
        group: 'Example apps',
        title: 'Sales pipeline',
        pitch: 'An editable deals grid on AG Grid. Switch features on and off to see what each adds.',
        tagline: 'Editable grid with modules',
        iconName: 'Financial',
        features: ['Auto-save', 'Grouping', 'Totals', 'Cell ranges', 'Colour rules', 'Row commands', 'Grid modules'],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'createEditingModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule', 'cells.hooks', 'locks.hooks.row', 'Form'],
        files: loadFiles('sales-pipeline'),
        dataset: 'deals',
        appProps: { features: FEATURES.values },
        demo: {
            steps: [
                { say: 'Hover an overdue deal: its close date offers commands.', do: 'hover', target: 'cell:Fabrikam: Support renewal/closedate', pause: 900 },
                { say: 'Push it a week: the date moves and the red goes.', do: 'click', target: 'text:Push a week', pause: 2200 },
                { say: 'Give a deal a 25% discount.', do: 'doubleClick', target: 'cell:Contoso: CRM rollout/discount', pause: 400 },
                { say: 'Give a deal a 25% discount.', do: 'type', text: '25', pause: 300 },
                { say: 'Give a deal a 25% discount.', do: 'press', text: 'Enter', pause: 1800 },
                { say: 'The CRM refuses it: the red icon says why.', do: 'click', target: 'cell:Contoso: CRM rollout/__checkbox__virtual', pause: 2800 },
                { say: 'The CRM refuses it: the red icon says why.', do: 'click', target: 'text:Dismiss', pause: 600 },
                { say: 'Total the deal values from the Value menu.', do: 'click', target: 'header:value', pause: 500 },
                { say: 'Total the deal values from the Value menu.', do: 'click', target: 'text:Sum', pause: 1800 },
                { say: 'Group by stage: each stage gets its own total.', do: 'click', target: 'header:stage', pause: 500 },
                { say: 'Group by stage: each stage gets its own total.', do: 'click', target: 'text:Group', pause: 2500 },
                { say: 'A quick view in the Close date menu keeps only overdue deals.', do: 'click', target: 'header:closedate', pause: 500 },
                { say: 'A quick view in the Close date menu keeps only overdue deals.', do: 'click', target: 'text:Overdue', pause: 3000 },
            ],
        },
        useRunnerExtras: useFeatureSwitcher,
        suggestions: [
            'Add a "Weighted value" column, Value times Probability, with a total under it',
            'Lock deals whose close date is more than 30 days overdue',
            'Draw Probability as a small progress bar in its cells',
        ],
        knowledge: ['grid', 'dataset-control', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Example apps',
        title: 'Office move plan',
        pitch: 'A project plan: a task tree beside a Gantt chart, with people, tags and holidays.',
        tagline: 'Task tree beside a Gantt',
        iconName: 'Timeline',
        features: ['Task tree', 'Gantt chart', 'Drag bars', 'Dependencies', 'Milestones', 'People and tags', 'Checklists'],
        builtWith: ['TaskDatasetControl', 'TaskGrid', 'TaskGantt', 'MemoryTaskStore', 'createMemoryLookupManyModule', 'createMemoryDependenciesModule', 'createMemoryMarkersModule', 'createMemoryNonWorkingDaysModule'],
        files: loadFiles('office-move'),
        demo: {
            highlights: [
                { target: '.gantt_task_line[data-task-id="network"]', label: 'Drag to reschedule' },
            ],
            steps: [
                { say: 'Drag a bar: the task moves to new dates.', do: 'drag', target: '.gantt_task_line[data-task-id="paint"] .gantt_task_content', by: { x: 70, y: 0 }, pause: 1800 },
                { say: 'Hover a bar for its details.', do: 'hover', target: '.gantt_task_line[data-task-id="network"] .gantt_task_content', pause: 2500 },
                { say: 'Add a task: click New and type its name.', do: 'click', target: 'text:New', pause: 800 },
                { say: 'Add a task: click New and type its name.', do: 'type', text: 'Order the plants', pause: 300 },
                { say: 'Add a task: click New and type its name.', do: 'press', text: 'Enter', pause: 1800 },
                { say: 'Switch to a flat list with each task\'s checklist.', do: 'click', target: 'text:Whole plan', pause: 500 },
                { say: 'Switch to a flat list with each task\'s checklist.', do: 'click', target: 'text:Every task', pause: 2500 },
            ],
        },
        suggestions: [
            'Add a "Budget" column to the tasks',
            'Add a milestone "Keys handed over" two weeks before the move',
            'Colour each Gantt bar in the colour of its status',
            'Add a right-click menu on the bars with "Add a subtask"',
        ],
        knowledge: ['task-grid', 'gantt', 'dataset-control', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Example apps',
        title: 'Trip planner',
        pitch: 'Europe\'s capitals on a map, with coloured pins, postcards, a ribbon command and a tour.',
        tagline: 'Records as pins on a map',
        iconName: 'MapPin',
        features: ['Map', 'Pins in colour', 'Popups of your own', 'Ribbon command', 'Views', 'Search', 'Fly-to tour'],
        builtWith: ['DatasetControl', 'LeafletMap', 'Map.Ui.MarkerPin', 'Map.Popup', 'useMapRecord', 'useMap', 'useMapModule', 'DatasetControl.Ribbon', 'DatasetControl.EmptyState'],
        files: loadFiles('trip-planner'),
        demo: {
            steps: [
                { say: 'Click a pin: the capital\'s postcard opens.', do: 'click', target: '[title="Lisbon"]', pause: 2200 },
                { say: 'Select Lisbon from its postcard.', do: 'click', target: 'text:Select', pause: 900 },
                { say: 'A ribbon command marks it visited: its pin gets a tick.', do: 'click', target: 'text:Mark 1 as visited', pause: 2500 },
                { say: 'Switch to the Wishlist view: only those pins stay.', do: 'click', target: 'text:All capitals', pause: 600 },
                { say: 'Switch to the Wishlist view: only those pins stay.', do: 'click', target: 'text:Wishlist', pause: 3000 },
                { say: 'Fly from capital to capital, west to east.', do: 'click', target: 'text:Start the tour', pause: 3000 },
                { say: 'Fly from capital to capital, west to east.', do: 'click', target: 'text:Next capital', pause: 3000 },
            ],
        },
        suggestions: [
            'Draw each capital\'s pin bigger the larger its population is',
            'Add a "Distance from Prague" line to every postcard',
            'Show the capitals in a grid under the map',
        ],
        knowledge: ['map', 'dataset-control', 'ribbon', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Example apps',
        title: 'Account form',
        pitch: 'A customer record in tabs and sections, with validation and a save your server can refuse.',
        tagline: 'Record form with validation',
        iconName: 'ContactCard',
        features: ['Tabs and sections', 'Field controls', 'Validation', 'Change tracking', 'Server errors', 'Messages'],
        builtWith: ['Form.Root', 'Form.Tabs', 'Form.Section', 'Form.Field', 'Form.Ribbon', 'FormRibbonComponents', 'Form.Notifications', 'createMemoryRecord'],
        files: loadFiles('account-form'),
        demo: {
            steps: [
                { say: 'Contoso has moved to Brno. Change the city.', do: 'click', target: '[data-id="cell-address1_city"] input', pause: 300 },
                { say: 'Contoso has moved to Brno. Change the city.', do: 'type', text: 'Brno', pause: 300 },
                { say: 'Their new phone number comes without the country code.', do: 'click', target: '[data-id="cell-telephone1"] input', pause: 300 },
                { say: 'Their new phone number comes without the country code.', do: 'type', text: '777 123 456', pause: 300 },
                { say: 'Their new phone number comes without the country code.', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 1200 },
                { say: 'The phone check flags it, and Save stops to say what is wrong.', do: 'click', target: 'text:Save', pause: 2500 },
                { say: 'Fix the phone, and raise the credit limit to 60,000.', do: 'click', target: '[data-id="cell-telephone1"] input', pause: 300 },
                { say: 'Fix the phone, and raise the credit limit to 60,000.', do: 'type', text: '+420 777 123 456', pause: 300 },
                { say: 'Fix the phone, and raise the credit limit to 60,000.', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 300 },
                { say: 'Fix the phone, and raise the credit limit to 60,000.', do: 'type', text: '60000', pause: 300 },
                { say: 'This time the form is happy, but the server refuses the save.', do: 'click', target: 'text:Save', pause: 2200 },
                { say: 'The message says why: over 50,000 needs finance to approve it.', do: 'click', target: 'text:Select to view them', pause: 3000 },
                { say: 'Settle for 50,000 and save again: it goes through.', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 300 },
                { say: 'Settle for 50,000 and save again: it goes through.', do: 'type', text: '50000', pause: 300 },
                { say: 'Settle for 50,000 and save again: it goes through.', do: 'click', target: 'text:Save', pause: 3000 },
            ],
        },
        suggestions: [
            'Add a Contacts tab with a grid of the people who work at Contoso',
            'Lock the credit limit while the relationship is Prospect',
            'Ask "Save Contoso?" in a dialog before every save',
        ],
        knowledge: ['form', 'data-providers', 'setup'],
    }),
    define({
        group: 'Example apps',
        title: 'Launch checklist',
        pitch: 'A to-do list over any provider: tick, rename, reorder, add and delete.',
        tagline: 'To-do list over any data',
        iconName: 'CheckList',
        features: ['Tick off', 'Rename in place', 'Drag to reorder', 'Add and delete', 'Overdue in red'],
        builtWith: ['DatasetControl', 'Checklist', 'sortChecklistProvider', 'cells.hooks.theme'],
        files: loadFiles('launch-checklist'),
        dataset: 'launchPlan',
        demo: {
            steps: [
                { say: 'Launch week. The first version is overdue: ship it and its date stops being red.', do: 'click', target: 'cell:Ship the first version/completed', pause: 1800 },
                { say: 'Nobody owns the release notes. Ben takes them.', do: 'doubleClick', target: 'cell:Write the release notes/owner', pause: 400 },
                { say: 'Nobody owns the release notes. Ben takes them.', do: 'type', text: 'Ben Carter', pause: 300 },
                { say: 'Nobody owns the release notes. Ben takes them.', do: 'press', text: 'Enter', pause: 1500 },
                { say: 'The demo video matters more now: make it High.', do: 'doubleClick', target: 'cell:Record the demo video/priority', pause: 800 },
                { say: 'The demo video matters more now: make it High.', do: 'click', target: '[role=option][title="High"]', pause: 1500 },
                { say: 'The notes link to the video, so record it first: drag it above them.', do: 'drag', target: 'cell:Record the demo video/name', by: { x: 0, y: -46 }, pause: 1800 },
                { say: 'One job is missing. Add it in the last row.', do: 'click', target: 'text:Add an item...', pause: 500 },
                { say: 'One job is missing. Add it in the last row.', do: 'type', text: 'Thank the beta testers', pause: 300 },
                { say: 'One job is missing. Add it in the last row.', do: 'press', text: 'Enter', pause: 1500 },
                { say: 'Every change is already saved: there is no Save button to forget.', do: 'show', target: 'cell:Thank the beta testers/name', pause: 2500 },
            ],
        },
        suggestions: [
            'Add a progress bar above the list with the share of done items',
            'Lock the names of finished items so they cannot be renamed',
            'Add an "Assign to me" command to items without an owner',
            'Show the total estimate under the list',
        ],
        knowledge: ['checklist', 'dataset-control', 'data-providers'],
    }),
]

export const DEMOS = APP_DEMOS

export const PLAYGROUND_ID = toStoryId('Playground', 'Playground')
export const BUILD_WITH_AI_ID = toStoryId('Build with AI', 'Build with AI')
