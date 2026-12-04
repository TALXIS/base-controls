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
        tryIt: [
            'Double-click a floor area, change it and Save: the sum follows.',
            'Tick two stores that are not open, then use Mark 2 as open.',
            'Click a store\'s name: its form opens with an opening plan.',
            'Change the opening date: the green Opening marker moves.',
            'Switch the view to On the map and click a pin.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'DatasetControl.Ribbon', 'LeafletMap', 'Form', 'TaskDatasetControl', 'TaskGrid', 'TaskGantt'],
        files: loadFiles('store-openings'),
        demo: {
            highlights: [
                { target: 'text:Lyon Part-Dieu', label: 'Opens a form and a plan' },
                { target: 'text:1,265', label: 'Live total' },
            ],
            steps: [
                { say: 'Edit a floor area right in the grid.', do: 'doubleClick', target: 'cell:Kraków Kazimierz/floorarea', pause: 400 },
                { say: 'Edit a floor area right in the grid.', do: 'type', text: '260', pause: 300 },
                { say: 'Edit a floor area right in the grid.', do: 'press', text: 'Enter', pause: 700 },
                { say: 'Save it: the total under the grid follows.', do: 'click', target: 'text:Save', pause: 1800 },
                { say: 'Tick two stores that are not open yet.', do: 'click', target: 'cell:Ghent Korenmarkt/__checkbox__virtual', pause: 300 },
                { say: 'Tick two stores that are not open yet.', do: 'click', target: 'cell:Ljubljana Stari trg/__checkbox__virtual', pause: 700 },
                { say: 'A ribbon command opens both at once.', do: 'click', target: 'text:Mark 2 as open', pause: 1800 },
                { say: 'Click a store: its form opens with an opening plan.', do: 'click', target: 'text:Bologna Santo Stefano', pause: 3000 },
                { say: 'Drag a bar on the Gantt chart to move a task.', do: 'drag', target: '.gantt_task_line[data-task-id="bologna-machines"]', by: { x: 90, y: 0 }, pause: 1800 },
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
        tryIt: [
            'Hover an overdue deal (red close date) and use Push a week.',
            'Set a discount over 20: the CRM refuses it, and the red icon says why.',
            'Pick Pipeline review: the deals grouped by stage, with totals.',
            'Pick Closing deals and mark a deal won: it turns green and locks.',
            'Open Features & Modules to switch each module on and off.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'createEditingModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule', 'cells.hooks', 'locks.hooks.row', 'Form'],
        files: loadFiles('sales-pipeline'),
        dataset: 'deals',
        appProps: { features: FEATURES.values },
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
        tryIt: [
            'Drag a bar to move its task, or drag its end to stretch it.',
            'Drag a task in the tree onto another to nest it.',
            'Hover a bar for its details; zoom in to see weekends shaded.',
            'Switch the view to Every task for a flat list with checklists.',
            'Click New, type a name and press Enter.',
        ],
        builtWith: ['TaskDatasetControl', 'TaskGrid', 'TaskGantt', 'MemoryTaskStore', 'createMemoryLookupManyModule', 'createMemoryDependenciesModule', 'createMemoryMarkersModule', 'createMemoryNonWorkingDaysModule'],
        files: loadFiles('office-move'),
        demo: {
            highlights: [
                { target: '.gantt_task_line[data-task-id="network"]', label: 'Drag to reschedule' },
                { target: 'cell:Install the network/assignedto', label: 'People and tags' },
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
        tryIt: [
            'Click a pin: its postcard opens. The colour is the region.',
            'Select two capitals in their postcards, then use Mark 2 as visited.',
            'Switch the view to Wishlist, or search for a country.',
            'Start the tour under the map, then Show all.',
        ],
        builtWith: ['DatasetControl', 'LeafletMap', 'Map.Ui.MarkerPin', 'Map.Popup', 'useMapRecord', 'useMap', 'useMapModule', 'DatasetControl.Ribbon', 'DatasetControl.EmptyState'],
        files: loadFiles('trip-planner'),
        demo: {
            highlights: [
                { target: 'text:Southern Europe', label: 'Pins in region colours' },
                { target: 'text:Start the tour', label: 'Fly from west to east' },
            ],
            steps: [
                { say: 'Click a pin: the capital\'s postcard opens.', do: 'click', target: '.leaflet-marker-icon', pause: 2200 },
                { say: 'Select it from the postcard.', do: 'click', target: 'text:Select', pause: 800 },
                { say: 'A ribbon command marks it visited: the pin gets a tick.', do: 'click', target: 'text:Mark 1 as visited', pause: 2200 },
                { say: 'Search: only the matching pins stay.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                { say: 'Search: only the matching pins stay.', do: 'type', text: 'Spain', pause: 300 },
                { say: 'Search: only the matching pins stay.', do: 'press', text: 'Enter', pause: 2500 },
                { say: 'Clear it and fly from capital to capital.', do: 'type', text: '', pause: 200 },
                { say: 'Clear it and fly from capital to capital.', do: 'press', text: 'Enter', pause: 2200 },
                { say: 'Clear it and fly from capital to capital.', do: 'click', target: 'text:Start the tour', pause: 2500 },
                { say: 'Clear it and fly from capital to capital.', do: 'click', target: 'text:Next capital', pause: 2500 },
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
        tryIt: [
            'Change the city: Unsaved changes shows beside Save.',
            'Type a phone number without +: the field says why it is wrong.',
            'Set the credit limit to 60,000 and Save: the server refuses it.',
            'Open the Preferences tab, or make the window narrow.',
        ],
        builtWith: ['Form.Root', 'Form.Tabs', 'Form.Section', 'Form.Field', 'Form.Ribbon', 'FormRibbonComponents', 'Form.Notifications', 'createMemoryRecord'],
        files: loadFiles('account-form'),
        demo: {
            highlights: [
                { target: 'text:Contoso Ltd', label: 'Your own ribbon slot' },
                { target: 'text:Key account: the contract renews on 31 March.', label: 'Your messages' },
            ],
            steps: [
                { say: 'Type a phone number without the country code.', do: 'click', target: 'input[aria-label="Phone"]', pause: 300 },
                { say: 'Type a phone number without the country code.', do: 'type', text: '777 123 456', pause: 300 },
                { say: 'Type a phone number without the country code.', do: 'press', text: 'Tab', pause: 2000 },
                { say: 'Fix it: the error goes, and Unsaved changes shows.', do: 'click', target: 'input[aria-label="Phone"]', pause: 300 },
                { say: 'Fix it: the error goes, and Unsaved changes shows.', do: 'type', text: '+420 777 123 456', pause: 300 },
                { say: 'Fix it: the error goes, and Unsaved changes shows.', do: 'press', text: 'Tab', pause: 1800 },
                { say: 'Raise the credit limit to 60,000.', do: 'click', target: 'input[aria-label="Credit limit"]', pause: 300 },
                { say: 'Raise the credit limit to 60,000.', do: 'type', text: '60000', pause: 300 },
                { say: 'Raise the credit limit to 60,000.', do: 'press', text: 'Tab', pause: 800 },
                { say: 'Save: the server refuses it and says why.', do: 'click', target: 'text:Save', pause: 3000 },
                { say: 'More fields wait on the next tab.', do: 'click', target: 'text:Preferences', pause: 2200 },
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
        tryIt: [
            'Tick off Ship the first version: its date stops being red.',
            'Double-click an item\'s name to rename it.',
            'Drag an item to another place in the list.',
            'Type in Add an item... and press Enter.',
        ],
        builtWith: ['DatasetControl', 'Checklist', 'sortChecklistProvider', 'cells.hooks.theme'],
        files: loadFiles('launch-checklist'),
        dataset: 'launchPlan',
        demo: {
            highlights: [
                { target: 'cell:Ship the first version/duedate', label: 'Overdue in red' },
            ],
            steps: [
                { say: 'Tick off the overdue item: its date stops being red.', do: 'click', target: 'cell:Ship the first version/completed', pause: 1800 },
                { say: 'Double-click a name to rename it.', do: 'doubleClick', target: 'cell:Write the release notes/name', pause: 400 },
                { say: 'Double-click a name to rename it.', do: 'type', text: 'Write the launch blog post', pause: 300 },
                { say: 'Double-click a name to rename it.', do: 'press', text: 'Enter', pause: 1500 },
                { say: 'Add an item at the end.', do: 'click', target: 'input[placeholder^="Add an item"]', pause: 300 },
                { say: 'Add an item at the end.', do: 'type', text: 'Celebrate', pause: 300 },
                { say: 'Add an item at the end.', do: 'press', text: 'Enter', pause: 2000 },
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
