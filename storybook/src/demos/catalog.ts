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

type IDemoDefinition = Omit<IDemo, 'id'> & { group: 'Example apps' | 'Make it yours' }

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
        color: '#8764b8',
        features: ['Views', 'Inline editing', 'Totals', 'Ribbon commands', 'Map view', 'Form in a panel', 'Gantt chart'],
        tryIt: [
            'Double-click a floor area, change it, then Save: the sum under it follows.',
            'Tick two stores that are not open and use Mark 2 as open.',
            'Click a store\'s name: its form opens in a panel, with its opening plan on a timeline.',
            'In the plan, drag a bar to move a task, or hover it for its details.',
            'Switch the view to On the map and click a pin.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'DatasetControl.Ribbon', 'LeafletMap', 'Form', 'TaskDatasetControl', 'TaskGantt'],
        files: loadFiles('store-openings'),
        suggestions: [
            'Add a "Budget" currency column with a total under it',
            'Colour the rows of stores opening in the next 30 days',
            'Add a view "Opening soon" with the stores that open in the next three months',
            'Add a view that shows the floor area per country as bars',
        ],
        knowledge: ['dataset-control', 'grid', 'map', 'form', 'data-providers'],
    }),
    define({
        group: 'Example apps',
        title: 'Sales pipeline',
        pitch: 'An editable deals grid on AG Grid. Switch features on and off to see what the grid does by itself and what a few lines of code add.',
        iconName: 'Financial',
        color: '#107c10',
        features: ['Editing', 'Auto-save', 'Grouping', 'Totals', 'Cell ranges', 'Copy and paste', 'Colour rules', 'Grid modules'],
        tryIt: [
            'Hover an overdue deal (red close date) and use Push a week.',
            'Set a Discount over 20, then click the red icon at the row\'s start to read why the CRM refused it.',
            'Pick Pipeline review: the deals grouped by stage, each group row with its stage\'s total value.',
            'Pick Closing deals, tick two open deals and mark one of them won: both close and lock.',
            'Open Features & Modules to switch the built-in modules and this app\'s own on and off one by one.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'createEditingModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule', 'cells.hooks', 'locks.hooks.row'],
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
        color: '#ca5010',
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
        color: '#0078d4',
        features: ['Map', 'Pins in colour', 'Popups of your own', 'Ribbon command', 'Views', 'Search', 'Fly-to tour'],
        tryIt: [
            'Click a pin to open its postcard. Its colour is the region; a tick means visited.',
            'Select two capitals in their postcards, then use Mark 2 as visited in the ribbon.',
            'Switch the view to Wishlist, or search for a country: the pins follow.',
            'Start the tour under the map, then Show all.',
        ],
        builtWith: ['DatasetControl', 'LeafletMap', 'Map.Ui.MarkerPin', 'Map.Popup', 'useMapRecord', 'useMap', 'useMapModule', 'DatasetControl.Ribbon'],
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
        pitch: 'A customer record in tabs, columns and sections: a field control for every data type, validation, unsaved-change tracking and a save your server can refuse.',
        iconName: 'ContactCard',
        color: '#038387',
        features: ['Tabs and sections', 'Field controls', 'Validation', 'Change tracking', 'Save', 'Messages'],
        tryIt: [
            'Change the city: Unsaved changes shows and Save turns on. Save it.',
            'Clear the account name, or type a phone number without +, then Save to see why it is refused.',
            'Set the credit limit to 60,000 and Save: the server refuses it and says why above the form.',
            'Open the Preferences tab, and make the window narrow to see two columns become one.',
        ],
        builtWith: ['Form.Root', 'Form.Tabs', 'Form.Section', 'Form.Field', 'Form.Ribbon', 'Form.Notifications', 'createMemoryRecord'],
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
        color: '#c19c00',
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

export const MAKE_IT_YOURS_DEMOS = [
    define({
        group: 'Make it yours',
        title: 'Your brand',
        pitch: 'Generate a whole theme from three brand colours, for light pages and dark ones, and every control follows it.',
        iconName: 'Color',
        color: '#e3008c',
        features: ['Theme builder', 'App theme', 'Dark mode'],
        tryIt: [
            'Open the code and change the accent colour.',
            'Switch Storybook\'s theme toggle to dark: the app takes the brand\'s dark colours.',
            'Open a store: the panel, the form and the timeline wear the brand too.',
        ],
        builtWith: ['useThemeBuilder', 'AppThemeProvider', 'useTheme'],
        files: loadFiles('your-brand', 'store-openings'),
        suggestions: [
            'Use a dark green brand with a cream background',
            'Add a colour picker above the app that changes the accent while it runs',
        ],
        knowledge: ['theming', 'setup'],
    }),
    define({
        group: 'Make it yours',
        title: 'Your language',
        pitch: 'Every label the controls draw, translated by wrapping the app in one provider; column and view names are your data, translated where you define them.',
        iconName: 'LocaleLanguage',
        color: '#5c2e91',
        features: ['Czech built in', 'Your own wording', 'Your own languages'],
        tryIt: [
            'Open a column menu and Edit columns: they are in Czech.',
            'Open a store: its form and its opening plan are in Czech too.',
            'Change the search box\'s wording in the code.',
        ],
        builtWith: ['LabelsProvider', 'CZECH_LABELS'],
        files: loadFiles('your-language', 'store-openings'),
        suggestions: [
            'Translate the app into German',
            'Rename "Save" to "Publish" everywhere',
        ],
        knowledge: ['localization', 'setup'],
    }),
    define({
        group: 'Make it yours',
        title: 'Change what it draws',
        pitch: 'Replace one piece a control draws through a slot, and keep the rest: the store map\'s pins in each store\'s status colour, with a popup of your own.',
        iconName: 'Edit',
        color: '#986f0b',
        features: ['Slots', 'components prop', 'Pins of your own', 'Popups of your own'],
        tryIt: [
            'Switch the view to On the map: each pin has its status colour.',
            'Click a pin: its popup shows the status beside the name and how far off the opening is.',
            'Tick two stores in All stores, Mark 2 as open, and see their pins turn green.',
        ],
        builtWith: ['components', 'Map.Ui.MarkerPin', 'Map.Popup', 'Field.Value', 'useMapRecord'],
        files: loadFiles('custom-pins', 'store-openings'),
        suggestions: [
            'Put a small store icon in the middle of each pin',
            'Add a link to the popup that opens the store\'s form',
            'Draw the Status cells in the grid as coloured dots with a label',
        ],
        knowledge: ['extension-model', 'map', 'grid', 'dataset-control'],
    }),
    define({
        group: 'Make it yours',
        title: 'Write a grid module',
        pitch: 'Add behaviour to the grid as a module of your own: one locks won and lost deals, another counts unsaved changes in a bar inside the grid.',
        iconName: 'Puzzle',
        color: '#004e8c',
        features: ['Grid modules', 'Hooks', 'Locks', 'Surfaces', 'Module events'],
        tryIt: [
            'Double-click an open deal\'s Value and change it: the bar under the rows counts it. Save all saves it.',
            'Double-click a won deal: the row is locked, but its Stage still opens to reopen the deal.',
            'Tick open deals and use Mark as won in the ribbon: their rows lock at once.',
        ],
        builtWith: ['IGridModule', 'IGridModuleMap', 'grid.modules.observe', 'locks.hooks.row', 'locks.hooks.cell', 'surfaces.hooks.surfaces', 'useGridModule', 'useEventEmitter'],
        files: loadFiles('grid-module'),
        suggestions: [
            'Write a module that tints the close dates of overdue open deals red',
            'Add a Discard all button to the unsaved changes bar',
            'Show the total value of the unsaved deals in the bar',
        ],
        knowledge: ['grid', 'extension-model', 'dataset-control', 'data-providers'],
    }),
    define({
        group: 'Make it yours',
        title: 'A control of your own',
        pitch: 'Write your own control on the same runtime as the library\'s: it loads, shows a failure with Try again, and sits in a form beside the built-in fields.',
        iconName: 'Processing',
        color: '#69797e',
        features: ['RuntimeHost', 'Loading', 'Failure and retry'],
        tryIt: [
            'Click a store\'s name: its footfall forecast loads in the form.',
            'Open another store: every second load fails, so use Try again.',
        ],
        builtWith: ['Runtime', 'RuntimeHost', 'useRuntime', 'Form.Section'],
        files: loadFiles('own-control', 'store-openings'),
        suggestions: [
            'Show the forecast as a bar for each weekday',
            'Add a Refresh button that loads the forecast again',
        ],
        knowledge: ['runtime', 'extension-model', 'form'],
    }),
]

export const DEMOS = [...APP_DEMOS, ...MAKE_IT_YOURS_DEMOS]

export const PLAYGROUND_ID = toStoryId('Playground', 'Playground')
export const BUILD_WITH_AI_ID = toStoryId('Build with AI', 'Build with AI')
