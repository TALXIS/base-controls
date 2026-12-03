import type { IGridExampleFile } from '../grid/GridLivePreview'
import { IDemo, toStoryId } from './demo'
import { useFeatureSwitcher } from './sales-pipeline/useFeatureSwitcher'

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
        pitch: 'A small app for a coffee chain opening new stores: views, editing, a map, a form in a panel and an opening plan on a timeline.',
        iconName: 'Shop',
        features: ['Views', 'Inline editing', 'Totals', 'Ribbon commands', 'Map view', 'Form in a panel', 'Gantt chart'],
        tryIt: [
            'Double-click a floor area, change it, then Save: the sum under it follows.',
            'Tick two stores that are not open and use Mark 2 as open.',
            'Click a store\'s name: its form opens in a panel, with its opening plan on a timeline.',
            'Change the opening date in the form: the green Opening marker on the timeline moves with it.',
            'In the plan, drag a bar to move a task, or hover it for its details.',
            'Switch the view to On the map and click a pin.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'DatasetControl.Ribbon', 'LeafletMap', 'Form', 'TaskDatasetControl', 'TaskGrid', 'TaskGantt'],
        files: loadFiles('store-openings'),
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
        pitch: 'An editable deals grid on AG Grid. Switch features on and off to see what the grid does by itself and what a few lines of code add.',
        iconName: 'Financial',
        features: ['Editing', 'Auto-save', 'Grouping', 'Totals', 'Cell ranges', 'Copy and paste', 'Colour rules', 'Grid modules'],
        tryIt: [
            'Hover an overdue deal (red close date) and use Push a week: it is due a week from today.',
            'Set a Discount over 20, then click the red icon at the row\'s start to read why the CRM refused it.',
            'Pick Pipeline review: the deals grouped by stage, each group row with its stage\'s total value.',
            'Pick Closing deals, tick two open deals and mark one of them won: both turn green at 100% and lock.',
            'Open Features & Modules to switch the built-in modules and this app\'s own on and off one by one.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'createEditingModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule', 'cells.hooks', 'locks.hooks.row', 'Form'],
        files: loadFiles('sales-pipeline'),
        dataset: 'deals',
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
        pitch: 'A project plan as a task tree beside a Gantt chart, with people, tags, checklists, dependencies, milestones and holidays.',
        iconName: 'Timeline',
        features: ['Task tree', 'Gantt chart', 'Drag bars', 'Dependencies', 'Milestones', 'Holidays', 'People and tags', 'Checklists'],
        tryIt: [
            'Drag a bar on the timeline to move the task, or drag its end to stretch it.',
            'Drag a task in the tree onto another to nest it.',
            'Hover a bar for its tooltip, then zoom in until days show: weekends and holidays are shaded.',
            'Switch the view to Every task for a flat list with each task\'s status and checklist.',
            'Click New, type a name and press Enter.',
        ],
        builtWith: ['TaskDatasetControl', 'TaskGrid', 'TaskGantt', 'MemoryTaskStore', 'createMemoryLookupManyModule', 'createMemoryDependenciesModule', 'createMemoryMarkersModule', 'createMemoryNonWorkingDaysModule'],
        files: loadFiles('office-move'),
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
        pitch: 'Europe\'s capitals on a map, with views, postcards in the popups, a ribbon command and a guided tour from west to east.',
        iconName: 'MapPin',
        features: ['Map', 'Pins in colour', 'Popups of your own', 'Ribbon command', 'Views', 'Search', 'Fly-to tour'],
        tryIt: [
            'Click a pin to open its postcard with the capital\'s population. Its colour is the region; a tick means visited.',
            'Select two capitals in their postcards, then use Mark 2 as visited in the ribbon.',
            'Switch the view to Wishlist, or search for a country: the pins follow, and a search without matches says so.',
            'Start the tour under the map, then Show all.',
        ],
        builtWith: ['DatasetControl', 'LeafletMap', 'Map.Ui.MarkerPin', 'Map.Popup', 'useMapRecord', 'useMap', 'useMapModule', 'DatasetControl.Ribbon', 'DatasetControl.EmptyState'],
        files: loadFiles('trip-planner'),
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
        pitch: 'A customer record in tabs, columns and sections: field controls for text, phone, email, money, dates and choices, with validation, unsaved-change tracking and a save your server can refuse.',
        iconName: 'ContactCard',
        features: ['Tabs and sections', 'Field controls', 'Validation', 'Change tracking', 'Save', 'Messages'],
        tryIt: [
            'Change the city: Unsaved changes shows beside Save. Save it, and Saved! shows for a moment.',
            'Clear the account name, or type a phone number without +, then Save to see why it is refused.',
            'Set the credit limit to 60,000 and Save: the server refuses it. Open the messages above the form to read why.',
            'Open the Preferences tab, and make the window narrow to see two columns become one.',
        ],
        builtWith: ['Form.Root', 'Form.Tabs', 'Form.Section', 'Form.Field', 'Form.Ribbon', 'FormRibbonComponents', 'Form.Notifications', 'createMemoryRecord'],
        files: loadFiles('account-form'),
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
        pitch: 'A to-do list over any provider: tick items off, rename them, drag them into order, add and delete, with overdue dates in red.',
        iconName: 'CheckList',
        features: ['Tick off', 'Rename in place', 'Drag to reorder', 'Add and delete', 'Overdue in red'],
        tryIt: [
            'Tick off Ship the first version: its overdue date stops being red.',
            'Double-click an item\'s name to rename it.',
            'Drag an item to another place in the list.',
            'Type in Add an item... and press Enter, then hover it and click × to delete it.',
            'Open the Data tab to see the records the list draws.',
        ],
        builtWith: ['DatasetControl', 'Checklist', 'sortChecklistProvider', 'cells.hooks.theme'],
        files: loadFiles('launch-checklist'),
        dataset: 'launchPlan',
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
