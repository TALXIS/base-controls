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

type IDemoDefinition = Omit<IDemo, 'id'> & { group: 'Apps' | 'Make it yours' }

const define = (definition: IDemoDefinition): IDemo & { group: IDemoDefinition['group'] } => ({
    ...definition,
    id: toStoryId(`${definition.group}/${definition.title}`, definition.title),
})

export const APP_DEMOS = [
    define({
        group: 'Apps',
        title: 'Store openings',
        pitch: 'A small app for a coffee chain opening new stores: views, editing, a map, a form in a panel and an opening plan on a timeline.',
        iconName: 'Shop',
        color: '#8764b8',
        features: ['Views', 'Inline editing', 'Totals', 'Ribbon commands', 'Map view', 'Form in a panel', 'Gantt chart'],
        tryIt: [
            'Switch the view to On the map and click a pin.',
            'Double-click a floor area, change it, then Save.',
            'Tick two stores that are not open and use Mark 2 as open.',
            'Click a store\'s name: its form opens in a panel, with the opening plan at the bottom.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'DatasetControl.Ribbon', 'LeafletMap', 'Form', 'TaskDatasetControl', 'TaskGantt'],
        files: loadFiles('store-openings'),
        suggestions: [
            'Add a "Budget" currency column with a total under it',
            'Colour the rows of stores opening in the next 30 days',
            'Add a view "Opening this year" sorted by opening date',
            'Add a tab with a chart-like summary of floor area per country',
        ],
        knowledge: ['dataset-control', 'grid', 'map', 'form', 'data-providers'],
    }),
    define({
        group: 'Apps',
        title: 'Sales pipeline',
        pitch: 'An editable deals grid on AG Grid. Switch features on and off to see what the grid does by itself and what a few lines of code add.',
        iconName: 'Financial',
        color: '#107c10',
        features: ['Editing', 'Auto-save', 'Grouping', 'Totals', 'Cell ranges', 'Copy and paste', 'Colour rules', 'Grid modules'],
        tryIt: [
            'Pick a preset above the grid: Read-only list, Spreadsheet, Pipeline review.',
            'Open the Stage menu and group by it to see totals per stage.',
            'Set a discount over 20% with Auto-save on and read why the save is refused.',
            'Try Closing deals: select a few and mark them won.',
        ],
        builtWith: ['DatasetControl', 'ClientSideGrid', 'createEditingModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule'],
        files: loadFiles('sales-pipeline'),
        dataset: 'deals',
        useRunnerExtras: useFeatureSwitcher,
        suggestions: [
            'Add a "Probability" column and a weighted value column that multiplies it with Value',
            'Lock every deal that is in Negotiation for more than 30 days',
            'Show a progress bar in the Value cells instead of plain numbers',
        ],
        knowledge: ['grid', 'dataset-control', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Apps',
        title: 'Office move plan',
        pitch: 'A project plan as a task tree beside a Gantt chart, with people, tags, checklists, dependencies, milestones and holidays.',
        iconName: 'Timeline',
        color: '#ca5010',
        features: ['Task tree', 'Gantt chart', 'Drag bars', 'Dependencies', 'Milestones', 'People and tags', 'Checklists'],
        tryIt: [
            'Drag a bar on the timeline to move the task, or drag its end to stretch it.',
            'Drag a task in the tree onto another to nest it.',
            'Switch the view to Every task for a flat list with checklists.',
            'Use the zoom slider, then hover a bar for its tooltip.',
        ],
        builtWith: ['TaskDatasetControl', 'TaskGrid', 'TaskGantt', 'MemoryTaskStore', 'createMemoryDependenciesModule', 'createMemoryMarkersModule'],
        files: loadFiles('office-move'),
        suggestions: [
            'Add a "Budget" column to the tasks',
            'Add a milestone "Keys handed over" two weeks before the move',
            'Colour the Gantt bars by their first tag',
        ],
        knowledge: ['task-grid', 'gantt', 'dataset-control', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Apps',
        title: 'Trip planner',
        pitch: 'Europe\'s capitals on a map, with views, postcards in the popups, a ribbon command and a guided tour from west to east.',
        iconName: 'MapPin',
        color: '#0078d4',
        features: ['Map', 'Pins in colour', 'Popups of your own', 'Views', 'Search', 'Fly-to tour'],
        tryIt: [
            'Click a pin to open its postcard.',
            'Select capitals in their popups and Mark them as visited.',
            'Search for a country, then start the tour.',
            'Switch views to see the map follow the provider.',
        ],
        builtWith: ['DatasetControl', 'LeafletMap', 'Map.Popup', 'useMap', 'useMapModule', 'DatasetControl.Ribbon'],
        files: loadFiles('trip-planner'),
        suggestions: [
            'Draw each capital\'s pin bigger the larger its population is',
            'Add a "Distance from Prague" line to every postcard',
            'Show the capitals in a grid under the map',
        ],
        knowledge: ['map', 'dataset-control', 'ribbon', 'data-providers', 'extension-model'],
    }),
    define({
        group: 'Apps',
        title: 'Account form',
        pitch: 'A record in tabs, columns and sections, with Save, unsaved-change tracking and messages, from a few lines of JSX.',
        iconName: 'ContactCard',
        color: '#038387',
        features: ['Tabs', 'Sections', 'Field controls', 'Save', 'Change tracking', 'Messages'],
        tryIt: [
            'Change the phone number and watch Save and Unsaved changes appear.',
            'Switch to the Notes tab.',
            'Pick another industry.',
        ],
        builtWith: ['Form.Root', 'Form.Tabs', 'Form.Section', 'Form.Field', 'Form.Ribbon', 'createMemoryRecord'],
        files: loadFiles('account-form'),
        suggestions: [
            'Make the account name required and show an error when it is empty',
            'Add an email field that must contain an @',
            'Lay the General tab out in two columns on wide screens and one on phones',
        ],
        knowledge: ['form', 'data-providers', 'setup'],
    }),
    define({
        group: 'Apps',
        title: 'Launch checklist',
        pitch: 'A to-do list over any provider: tick items off, rename them, drag them into order, add and delete.',
        iconName: 'CheckList',
        color: '#c19c00',
        features: ['Tick off', 'Rename in place', 'Drag to reorder', 'Add and delete'],
        tryIt: [
            'Tick an item off.',
            'Drag an item to another place in the list.',
            'Open the Data tab to see the records the list draws.',
        ],
        builtWith: ['DatasetControl', 'Checklist', 'sortChecklistProvider'],
        files: loadFiles('launch-checklist'),
        dataset: 'launchPlan',
        suggestions: [
            'Show completed items struck through and greyed out',
            'Add a "Due date" to every item and show it after its name',
            'Add a progress bar above the list with the share of done items',
        ],
        knowledge: ['checklist', 'dataset-control', 'data-providers'],
    }),
]

export const MAKE_IT_YOURS_DEMOS = [
    define({
        group: 'Make it yours',
        title: 'Your brand',
        pitch: 'Generate a whole theme from three brand colours and every control follows it.',
        iconName: 'Color',
        color: '#e3008c',
        features: ['Theme builder', 'App theme', 'Dark mode'],
        tryIt: [
            'Open the code and change the accent colour.',
            'Switch Storybook\'s theme toggle to dark.',
        ],
        builtWith: ['useThemeBuilder', 'AppThemeProvider'],
        files: loadFiles('your-brand', 'store-openings'),
        suggestions: [
            'Use a dark green brand with a cream background',
            'Give the map view its own darker theme',
        ],
        knowledge: ['theming', 'setup'],
    }),
    define({
        group: 'Make it yours',
        title: 'Your language',
        pitch: 'Every label the controls draw, translated by wrapping the app in one provider.',
        iconName: 'LocaleLanguage',
        color: '#5c2e91',
        features: ['Czech built in', 'Your own wording', 'Your own languages'],
        tryIt: [
            'Open a column menu and the view switcher: they are in Czech.',
            'Change one label to your own wording in the code.',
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
        pitch: 'Replace one piece a control draws through a slot, and keep the rest: pins in each store\'s status colour with a popup of your own.',
        iconName: 'Edit',
        color: '#986f0b',
        features: ['Slots', 'components prop', 'Pins of your own', 'Popups of your own'],
        tryIt: [
            'Switch to On the map: each pin has its status colour.',
            'Click a pin and open the store from its popup.',
        ],
        builtWith: ['components', 'Map.Ui.MarkerPin', 'Map.Popup', 'useMapRecord'],
        files: loadFiles('custom-pins', 'store-openings'),
        suggestions: [
            'Draw the pins as small store icons instead',
            'Add the floor area to the popup',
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
        features: ['Grid modules', 'Hooks', 'Locks', 'Surfaces'],
        tryIt: [
            'Try to edit a won deal: it is locked.',
            'Edit an open deal and watch the bar count unsaved changes.',
        ],
        builtWith: ['IGridModule', 'grid.modules.observe', 'locks.hooks.row', 'useGridModule', 'useGridService'],
        files: loadFiles('grid-module'),
        suggestions: [
            'Write a module that highlights overdue deals in red',
            'Make the bar offer Save and Discard buttons',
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
            'Open a store: its footfall forecast loads in the form.',
            'Open another store: every second load fails, so try again.',
        ],
        builtWith: ['RuntimeHost', 'RuntimeLifecycle', 'useRuntime'],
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
