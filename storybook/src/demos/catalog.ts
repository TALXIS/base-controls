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
        title: 'Customer orders',
        pitch: 'An order form with its lines in a grid: totals that follow, a stock check and one Save.',
        tagline: 'Order form with a grid of lines',
        iconName: 'ShoppingCart',
        features: ['Form with a grid inside', 'Worked-out totals', 'Stock check', 'One Save for all', 'Add and remove lines', 'List and detail'],
        builtWith: ['Form', 'Form.Ribbon', 'Form.Notifications', 'createMemoryRecord', 'DatasetControl', 'Grid.ClientSide', 'createEditingModule', 'record.expressions'],
        files: loadFiles('customer-orders'),
        demo: {
            steps: [
                { say: 'Contoso rings: they need 40 chairs, not 12.', do: 'doubleClick', target: 'cell:Office chair/quantity', pause: 300 },
                { say: 'Contoso rings: they need 40 chairs, not 12.', do: 'type', text: '40', pause: 300 },
                { say: 'Contoso rings: they need 40 chairs, not 12.', do: 'press', text: 'Enter', pause: 1200 },
                { say: 'The warehouse holds only 24, and the cell says so.', do: 'hover', target: '[aria-label="Only 24 in stock."]', pause: 2200 },
                { say: 'Save refuses the whole order and names the line that is wrong.', do: 'click', target: 'text:Save', pause: 2600 },
                { say: 'Settle for 24: the line and the order total follow.', do: 'doubleClick', target: 'cell:Office chair/quantity', pause: 300 },
                { say: 'Settle for 24: the line and the order total follow.', do: 'type', text: '24', pause: 300 },
                { say: 'Settle for 24: the line and the order total follow.', do: 'press', text: 'Enter', pause: 2000 },
                { say: 'They want a whiteboard too. Pick it: its price fills in and the total grows.', do: 'click', target: 'text:Add line', pause: 900 },
                { say: 'They want a whiteboard too. Pick it: its price fills in and the total grows.', do: 'click', target: 'text:Whiteboard', pause: 2200 },
                { say: 'One Save stores the order with all its lines.', do: 'click', target: 'text:Save', pause: 2400 },
                { say: 'Back in the list, Contoso\'s total has followed: $9,898.', do: 'click', target: '[title="All orders"]', pause: 1500 },
                { say: 'Back in the list, Contoso\'s total has followed: $9,898.', do: 'show', target: 'cell:SO-1042/total', pause: 2500 },
            ],
        },
        suggestions: [
            'Add a "VAT 20%" line and a total with VAT under the lines',
            'Lock the whole order and its lines once it is shipped',
            'Refuse a delivery date in the past',
            'Show the products as cards to add from, beside the lines',
        ],
        knowledge: ['form', 'grid', 'records', 'dataset-control', 'data'],
    }),
    define({
        group: 'Example apps',
        title: 'Store openings',
        pitch: 'A coffee chain\'s new stores: a grid, a map, a form in a panel and a Gantt plan.',
        tagline: 'Grid, form, map and Gantt',
        iconName: 'Shop',
        features: ['Views', 'Inline editing', 'Totals', 'Ribbon commands', 'Form in a panel', 'Gantt chart', 'Map view'],
        builtWith: ['DatasetControl', 'Grid.ClientSide', 'DatasetControl.Ribbon', 'Map.Leaflet', 'Form', 'TaskGrid.DatasetControl', 'TaskGrid', 'TaskGantt'],
        files: loadFiles('store-openings'),
        demo: {
            highlights: [
                { target: 'text:1,265', label: 'Live total' },
            ],
            steps: [
                { say: 'A coffee chain opens eight stores. Kraków and Ghent have opened, but still say Fitting out: tick them.', do: 'click', target: 'cell:Kraków Kazimierz/__checkbox__virtual', pause: 500 },
                { say: 'A coffee chain opens eight stores. Kraków and Ghent have opened, but still say Fitting out: tick them.', do: 'click', target: 'cell:Ghent Korenmarkt/__checkbox__virtual', pause: 900 },
                { say: 'The ribbon now has a command for both. One click, and their status is saved.', do: 'click', target: 'text:Mark 2 as open', pause: 2200 },
                { say: 'Bologna is next. Its name opens the store\'s form, with the plan of its opening.', do: 'click', target: 'text:Bologna Santo Stefano', pause: 3000 },
                { say: 'The coffee machines arrive late: drag their bar, and the new dates are saved.', do: 'drag', target: '.gantt_task_line[data-task-id="bologna-machines"]', by: { x: 60, y: 0 }, pause: 2200 },
                { say: 'Close the form and look at the same stores on a map.', do: 'press', text: 'Escape', pause: 600 },
                { say: 'Close the form and look at the same stores on a map.', do: 'click', target: 'text:All stores', pause: 500 },
                { say: 'Close the form and look at the same stores on a map.', do: 'click', target: 'text:On the map', pause: 2200 },
                { say: 'Kraków\'s pin already says Open: the grid, the form and the map share their records.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)', pause: 3000 },
                { say: 'Kraków\'s pin already says Open: the grid, the form and the map share their records.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)', pause: 600 },
            ],
        },
        suggestions: [
            'Add a "Budget" currency column with a total under it',
            'Colour the rows of stores opening in the next 30 days',
            'Add a view "Opening soon" with the stores that open in the next three months',
            'Add a view "By country" that groups the stores by country, with each country\'s floor area summed',
        ],
        knowledge: ['dataset-control', 'grid', 'map', 'form', 'data'],
    }),
    define({
        group: 'Example apps',
        title: 'Sales pipeline',
        pitch: 'An editable deals grid on AG Grid. Switch features on and off to see what each adds.',
        tagline: 'Editable grid with modules',
        iconName: 'Financial',
        features: ['Auto-save', 'Grouping', 'Totals', 'Cell ranges', 'Fill handle', 'Colour rules', 'Row commands', 'Grid modules'],
        builtWith: ['DatasetControl', 'Grid.ClientSide', 'createEditingModule', 'createCellRangeSelectionModule', 'createGroupingModule', 'createAggregationModule', 'IGridModule', 'cells.hooks', 'locks.hooks.row', 'Form'],
        files: loadFiles('sales-pipeline'),
        dataset: 'deals',
        appProps: { features: FEATURES.values },
        demo: {
            steps: [
                { say: 'The red dates are overdue. Hover one, and it offers a way out.', do: 'hover', target: 'cell:Fabrikam: Support renewal/closedate', pause: 900 },
                { say: 'Push it a week: the date moves, saves itself and turns amber, due this week.', do: 'click', target: 'text:Push a week', pause: 1700 },
                { say: 'Give a deal a 25% discount.', do: 'doubleClick', target: 'cell:Contoso: CRM rollout/discount', pause: 400 },
                { say: 'Give a deal a 25% discount.', do: 'type', text: '25', pause: 300 },
                { say: 'Give a deal a 25% discount.', do: 'press', text: 'Enter', pause: 1200 },
                { say: 'The CRM refuses it: the red icon says why.', do: 'click', target: 'cell:Contoso: CRM rollout/__checkbox__virtual', pause: 2200 },
                { say: 'The CRM refuses it: the red icon says why.', do: 'click', target: 'text:Dismiss', pause: 600 },
                { say: 'Make it 20% instead: the CRM accepts it and the red icon goes.', do: 'doubleClick', target: 'cell:Contoso: CRM rollout/discount', pause: 400 },
                { say: 'Make it 20% instead: the CRM accepts it and the red icon goes.', do: 'type', text: '20', pause: 300 },
                { say: 'Make it 20% instead: the CRM accepts it and the red icon goes.', do: 'press', text: 'Enter', pause: 1300 },
                { say: 'Total the deal values from the Value menu.', do: 'click', target: 'header:value', pause: 500 },
                { say: 'Total the deal values from the Value menu.', do: 'click', target: 'text:Sum', pause: 1400 },
                { say: 'Group by stage: each stage gets its own total.', do: 'click', target: 'header:stage', pause: 500 },
                { say: 'Group by stage: each stage gets its own total.', do: 'click', target: 'text:Group', pause: 1900 },
                { say: 'Who needs a call today? The Overdue quick view leaves two deals, worth $40,500.', do: 'click', target: 'header:closedate', pause: 500 },
                { say: 'Who needs a call today? The Overdue quick view leaves two deals, worth $40,500.', do: 'click', target: 'text:Overdue', pause: 3000 },
            ],
        },
        useRunnerExtras: useFeatureSwitcher,
        suggestions: [
            'Add a "Weighted value" column, Value times Probability, with a total under it',
            'Lock deals whose close date is more than 30 days overdue',
            'Draw Probability as a small progress bar in its cells',
        ],
        knowledge: ['grid', 'grid-customize', 'dataset-control', 'data', 'extending'],
    }),
    define({
        group: 'Example apps',
        title: 'Office move plan',
        pitch: 'A project plan: a task tree beside a Gantt chart, with people, tags and holidays.',
        tagline: 'Task tree beside a Gantt',
        iconName: 'Timeline',
        features: ['Task tree', 'Gantt chart', 'Drag bars', 'Dependencies', 'Milestones', 'People and tags', 'Checklists'],
        builtWith: ['TaskGrid.DatasetControl', 'TaskGrid', 'TaskGantt', 'MemoryTaskStore', 'createMemoryLookupManyModule', 'createMemoryDependenciesModule', 'createMemoryMarkersModule', 'createMemoryNonWorkingDaysModule', 'tasks.hooks.task'],
        files: loadFiles('office-move'),
        demo: {
            highlights: [
                { target: '.gantt_task_line[data-task-id="network"]', label: 'Drag to reschedule' },
            ],
            steps: [
                { say: 'An office move over fifteen weeks. Hover a bar: its status, how far along it is and its dates.', do: 'hover', target: '.gantt_task_line[data-task-id="network"] .gantt_task_content', pause: 2500 },
                { say: 'The installers come later than planned: drag the network bar, and its new dates are saved.', do: 'drag', target: '.gantt_task_line[data-task-id="network"] .gantt_task_content', by: { x: 100, y: 0 }, pause: 1200 },
                { say: 'Good: it still ends before move-in day, the blue line. The arrow shows that Move in waits for it.', do: 'hover', target: '.gantt_scale_cell', pause: 3000 },
                { say: 'Nobody thought of the plants. Add a task: click New and type its name.', do: 'click', target: 'text:New', pause: 800 },
                { say: 'Nobody thought of the plants. Add a task: click New and type its name.', do: 'type', text: 'Order the plants', pause: 300 },
                { say: 'Nobody thought of the plants. Add a task: click New and type its name.', do: 'press', text: 'Enter', pause: 1800 },
                { say: 'The same plan as a flat list shows each task\'s checklist.', do: 'click', target: 'text:Whole plan', pause: 500 },
                { say: 'The same plan as a flat list shows each task\'s checklist.', do: 'click', target: 'text:Every task', pause: 2500 },
                { say: 'Hide the finished tasks to see only the work left.', do: 'click', target: 'text:Settings', pause: 700 },
                { say: 'Hide the finished tasks to see only the work left.', do: 'click', target: 'text:Hide inactive tasks', pause: 2500 },
            ],
        },
        suggestions: [
            'Add a "Budget" column to the tasks',
            'Add a milestone "Keys handed over" two weeks before the move',
            'Colour the Gantt bars by status instead of by tag',
            'Add a right-click menu on the bars with "Add a subtask"',
        ],
        knowledge: ['task-grid', 'task-stores', 'gantt', 'dataset-control', 'extending'],
    }),
    define({
        group: 'Example apps',
        title: 'Service visits',
        pitch: 'A repair team\'s day as a list and a map: see who is near, and give out the visits.',
        tagline: 'List and map side by side',
        iconName: 'MapPin',
        features: ['List beside a map', 'Pins of your own', 'Cards on the map', 'Ribbon menu', 'A view per person', 'Search'],
        builtWith: ['DatasetControl', 'Grid.ClientSide', 'Map.Leaflet', 'Map.Ui.Marker.Pin', 'Map.Popup', 'useMapRecord', 'useDataProviderEvents', 'DatasetControl.Ribbon', 'hooks.openRecord'],
        files: loadFiles('service-visits'),
        demo: {
            steps: [
                { say: 'A heating company\'s visits today, a colour for each technician. Two are red: nobody goes there yet.', do: 'hover', target: '[title="Hackney Nursery"]', pause: 2800 },
                { say: 'The nursery has no hot water. Click it in the list, and the map flies there.', do: 'click', target: 'text:Hackney Nursery', pause: 2800 },
                { say: 'Finn, in purple, works on both sides of it today. Give him the visit.', do: 'click', target: 'text:Assign 1 to…', pause: 800 },
                { say: 'Finn, in purple, works on both sides of it today. Give him the visit.', do: 'click', target: 'text:Finn Cole, 4 today', pause: 2200 },
                { say: 'Finn\'s day has five stops now, numbered in the order he drives.', do: 'click', target: 'text:All visits today', pause: 600 },
                { say: 'Finn\'s day has five stops now, numbered in the order he drives.', do: 'click', target: 'text:Finn\'s day', pause: 3000 },
                { say: 'What does the nursery need? The card on the map says what to bring.', do: 'click', target: '[title="Hackney Nursery"]', pause: 3000 },
                { say: 'What does the nursery need? The card on the map says what to bring.', do: 'click', target: '[title="Hackney Nursery"]', pause: 600 },
            ],
        },
        suggestions: [
            'Add a "Done" command that ticks a visit off and turns its pin grey',
            'Add a field for the notes the technician takes to every card',
            'Warn when somebody gets two visits at the same time',
        ],
        knowledge: ['map', 'dataset-control', 'ribbon', 'data', 'extending'],
    }),
    define({
        group: 'Example apps',
        title: 'Support desk',
        pitch: 'Tickets as cards on a board you draw yourself, with a form, a list and a save that can say no.',
        tagline: 'A board of your own',
        iconName: 'Headset',
        features: ['A control of your own', 'Drag between lanes', 'Refused saves', 'Form in a panel', 'Board and list views', 'Search'],
        builtWith: ['DatasetControl', 'useDataProviderEvents', 'Card', 'Field.OptionSet', 'useSurfaceMenuProps', 'DatasetControl.Notifications', 'Panel', 'Form', 'Grid.ClientSide'],
        files: loadFiles('support-desk'),
        demo: {
            steps: [
                { say: 'Nobody can print, and nobody is on it. Drag the ticket to In progress, and it is saved.', do: 'drag', target: 'text:Nobody can print on floor 2', by: { x: 300, y: 10 }, pause: 2200 },
                { say: 'The VPN works again. Drag that ticket to Solved.', do: 'drag', target: 'text:VPN drops every hour', by: { x: 300, y: 10 }, pause: 1200 },
                { say: 'The card goes back: the server wants to know what solved it.', do: 'show', target: 'text:Write down what solved it before you close the ticket.', pause: 2800 },
                { say: 'So open the ticket and write it down.', do: 'click', target: 'text:VPN drops every hour', pause: 1200 },
                { say: 'So open the ticket and write it down.', do: 'click', target: '[data-id="cell-solution"] textarea', pause: 300 },
                { say: 'So open the ticket and write it down.', do: 'type', text: 'Updated the VPN client.', pause: 500 },
                { say: 'Close it from the form this time, and save.', do: 'click', target: '[data-id="cell-status"] input', pause: 500 },
                { say: 'Close it from the form this time, and save.', do: 'click', target: '[role=option][title="Solved"]', pause: 700 },
                { say: 'Close it from the form this time, and save.', do: 'click', target: 'text:Save', pause: 1500 },
                { say: 'The card is in Solved: the form and the board share the ticket.', do: 'press', text: 'Escape', pause: 2500 },
                { say: 'Some people like rows better. The same tickets as a list.', do: 'click', target: 'text:Board', pause: 500 },
                { say: 'Some people like rows better. The same tickets as a list.', do: 'click', target: 'text:List', pause: 2500 },
            ],
        },
        suggestions: [
            'Show the name of the agent on every card',
            'Tint the cards red when the answer is overdue',
            'Allow at most three tickets in In progress',
            'Add a button that opens the form of a new ticket',
        ],
        knowledge: ['own-control', 'dataset-control', 'form', 'data', 'theming'],
    }),
    define({
        group: 'Example apps',
        title: 'New starters',
        pitch: 'Everybody who starts soon, with a checklist each and a bar that shows how ready they are.',
        tagline: 'A checklist for each record',
        iconName: 'CheckList',
        features: ['List and detail', 'Tick off', 'Add and reorder', 'Progress bars', 'Overdue in red', 'Saves by itself'],
        builtWith: ['Checklist', 'sortChecklistProvider', 'StackRank', 'DatasetControl', 'Grid.ClientSide', 'createRowSelectionModule', 'Field.Progress', 'cells.hooks.theme'],
        files: loadFiles('new-starters'),
        demo: {
            steps: [
                { say: 'Priya starts in two days, and red means overdue. Her laptop has just arrived: tick it off.', do: 'click', target: 'cell:Order a laptop/completed', pause: 1800 },
                { say: 'IT has made her accounts too. Tick by tick, her bar on the left grows.', do: 'click', target: 'cell:Create the accounts/completed', pause: 2200 },
                { say: 'She moves here from abroad. Add a job of her own in the last row.', do: 'click', target: 'text:Add an item...', pause: 400 },
                { say: 'She moves here from abroad. Add a job of her own in the last row.', do: 'type', text: 'Find a flat for the first weeks', pause: 300 },
                { say: 'She moves here from abroad. Add a job of her own in the last row.', do: 'press', text: 'Enter', pause: 1500 },
                { say: 'That one cannot wait: drag it above the open jobs.', do: 'drag', target: 'cell:Find a flat for the first weeks/name', by: { x: 0, y: -90 }, pause: 2000 },
                { say: 'Jonas is next. Everybody has a list of their own, and every change is already saved.', do: 'click', target: 'cell:Jonas Peeters/name', pause: 3000 },
            ],
        },
        suggestions: [
            'Add a button that gives a new starter the standard list',
            'Lock the names of finished jobs so they cannot be renamed',
            'Show only the jobs of IT, across all starters',
        ],
        knowledge: ['checklist', 'grid', 'grid-customize', 'dataset-control', 'data'],
    }),
]

export const DEMOS = APP_DEMOS

export const PLAYGROUND_ID = toStoryId('Playground', 'Playground')
export const BUILD_WITH_AI_ID = toStoryId('Build with AI', 'Build with AI')
