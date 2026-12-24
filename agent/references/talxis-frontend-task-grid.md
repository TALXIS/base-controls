# Task grid

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers `TaskGrid`: loading tasks, the field mapping, the tree, editing, dates and the built-in task modules.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`TaskGrid` shows tasks with subtasks as a tree in a grid: a project plan, a work breakdown, an action list with levels. Read this file first for any plan. For the bars on a timeline read `talxis-frontend-gantt.md`; to save to your own API or Dataverse read `talxis-frontend-task-stores.md`; for a flat to-do list with checkboxes read `talxis-frontend-checklist.md`.

## Start from this plan

```tsx
import ReactDOM from 'react-dom'
import { App, createRowSelectionModule, createTaskDraggingModule, createTaskEditingModule, DatasetControl, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/frontend'
import type { ITaskGridLoadResult, ITaskRuntime } from '@talxis/frontend'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IRawRecord } from '@talxis/frontend/data'

const parent = (id: string) => [{ id: { guid: id }, etn: 'task', name: '' }]

//outside the component: onLoad runs again on every mount and the table keeps the edits
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'move', subject: 'Move office', parentid: null, stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-03-27', done: 30 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: parent('move'), stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-16', done: 100 },
    { taskid: 'desks', subject: 'Order desks', parentid: parent('move'), stackrank: '0|200000:', statecode: 0, start: '2026-01-19', due: '2026-01-30', done: 0 },
] })

//without it a bare date shows as the day before west of Greenwich
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }
const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY, visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY, visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130 },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const controlModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

const Plan = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={controlModules} enableCreation enableEditing enableDeletion height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
            <TaskGrid.DatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root stateKey='grid' defaultExpandedLevel={1} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Plan /></App>, document.getElementById('root'))
```

`TaskGrid.DatasetControl` holds the tasks and takes the other props of a `DatasetControl` too, such as `stateKey`, `onSetup` and `components` (`talxis-frontend-dataset-control.md`). `TaskGrid.Root` draws them and takes the props of a `Grid` (`talxis-frontend-grid.md`); `enableZebra` is off and `enableOptionSetColors` on. The chart is added in `talxis-frontend-gantt.md`.

`height` belongs on `TaskGrid.DatasetControl`: a CSS length, or `'100%'` inside a parent that has a height. Without it the grid grows to 15 rows and then scrolls (`maxVisibleRows` on `TaskGrid.Root`).

## Map the fields

`fieldMapping` tells the control which columns hold what. Mapped columns load even when a view leaves them out.

| Key | Required | The column holds |
|---|---|---|
| `parentId` | yes | The parent as a lookup value, `[{ id: { guid }, etn, name }]`, or `null` at the top level. Not a bare id |
| `subject` | yes | The task's name |
| `stackRank` | yes | The order among siblings: LexoRank text such as `'0\|100000:'` |
| `stateCode` | no, `'statecode'` when left out | `0` for an active task. Any other value, `null` or a missing column makes the task inactive and read-only |
| `startDate`, `endDate` | only for the chart | `DateAndTime.DateOnly` or `DateAndTime.DateAndTime` |
| `duration` | no | Minutes |
| `percentComplete` | no | 0 to 100; drawn as a progress bar |

A task whose parent is not loaded shows at the top level. Tasks whose parents form a loop are left out, with a console warning.

### Make ranks for rows that have none

A rank must be LexoRank text, and siblings need different ones. Numbers and plain text such as `'1'` or `'a'` throw while the tree is built, and a task cannot be placed between two equal ranks. Make them in list order:

```ts
import { StackRank } from '@talxis/frontend'

const withRanks = <T extends object>(rowsInOrder: T[]) => {
    let rank: string | undefined
    return rowsInOrder.map(row => {
        rank = StackRank.between(rank)
        return { ...row, stackrank: rank }
    })
}
```

`StackRank.between(previous?, next?)` gives a rank between two neighbours, or beyond one of them. A backend that keeps numbers converts in its store (`talxis-frontend-task-stores.md`).

## Turn on what the user may do

Everything is off until you turn it on. Two props take modules, and a module in the wrong one does not compile: `TaskGrid.DatasetControl.modules` takes what the tasks carry (dragging, people, dependencies, views), `TaskGrid.Root.modules` takes what the grid does (editing, selection, filters).

| The user can | Needs |
|---|---|
| Edit cells | `enableEditing`, and `createTaskEditingModule()` in `TaskGrid.Root.modules`. Every edit saves at once |
| Add tasks: New, **+** on a row | `enableCreation`; New also needs `<TaskGrid.DatasetControl.Ribbon />` |
| Select rows | `createRowSelectionModule({ mode: 'multiple' })` in `TaskGrid.Root.modules` |
| Delete | `enableDeletion`, the ribbon and row selection. Delete shows once a row is selected |
| Edit in a form (Edit) | `enableEditing`, the ribbon, row selection and a store with an `openTasks` of its own |
| Drag rows to reorder and nest | `enableEditing`, and `createTaskDraggingModule()` in `TaskGrid.DatasetControl.modules` |
| Sort and filter by column | `createSortingModule()`, `createFilteringModule()` in `TaskGrid.Root.modules` |
| Copy and paste | `createCellRangeSelectionModule()`, `createClipboardModule()` in `TaskGrid.Root.modules` (`talxis-frontend-grid.md`) |
| Pick columns, keep own views | `DatasetControl.EditColumns`, `createLocalStorageUserQueriesModule<ITaskViewData>(…)` in `TaskGrid.DatasetControl.modules` (`talxis-frontend-views.md`) |

`TaskGrid.Root` does not take the grid's own `createEditingModule`, grouping or aggregation modules.

### Show a read-only plan

Leave out the three `enable…` props. The ribbon keeps Refresh, and the **+**, dragging and cell editors are gone. A click on a task's name still opens it through the store; `enableNavigation={false}` turns that off:

```tsx
const ReadOnlyPlan = (props: { onLoad: (taskRuntime: ITaskRuntime) => ITaskGridLoadResult }) => <TaskGrid.DatasetControl onLoad={props.onLoad} height='100%'>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={1} enableNavigation={false} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
```

To lock single tasks or columns of an editable plan, use the grid's locks (`talxis-frontend-grid-customize.md`): a task whose row is locked cannot be edited, moved, or given subtasks. `metadata: { IsValidForUpdate: false }` on a column locks the column.

## What happens on an edit, a create, a move and a delete

- **Edit**: the cell saves its task at once. The task, its subtasks, ancestors and successors stay locked until the save is done.
- **Create**: the row shows at once, loading, until the store answers. The name starts as "(No Name)" and its editor opens. New goes to the top level, **+** under its row; both put the task first among its siblings (`<TaskGrid.DatasetControl defaultCreatePosition='last'>` changes it). A new task stays visible until the view loads again, even if a filter leaves it out.
- **Move**: a drag sets the parent and the rank and saves the task like an edit. Dragging sideways changes the level; resting on a row drops into it. Moving is refused while the plan is sorted by another column than the rank, shown as a flat list, or the task or its new parent is inactive, being created or being saved.
- **Delete**: a dialog asks, naming the number of subtasks that go too. The subtree is deleted, deepest level first. Inactive tasks can be deleted.

What the user sees when the server says no is in `talxis-frontend-task-stores.md` ("When the server refuses").

## Views, flat list and what opens first

Without views, the store's columns that are not hidden show. With views, return `getViews` and `getView` together:

```tsx
import { MemoryTaskStore, PATH_COLUMN_NAME } from '@talxis/frontend'
import type { IDatasetControlViewDefinition, ITaskDataProvider, ITaskGridLoadResult, ITaskRuntime, ITaskViewData } from '@talxis/frontend'

const getView = async (viewId: string, provider: ITaskDataProvider): Promise<IDatasetControlViewDefinition<ITaskViewData>> => {
    provider.setQuickFindColumns(['subject', 'owner'])
    if (viewId === 'due') {
        provider.setSorting([{ name: 'due', sortDirection: 0 }])
        return { columns: [{ name: 'subject', visualSizeFactor: 220 }, { name: PATH_COLUMN_NAME }, { name: 'due' }], data: { isFlatList: true } }
    }
    return { columns: [{ name: 'subject', visualSizeFactor: 280 }, { name: 'owner' }, { name: 'start' }, { name: 'due' }, { name: 'done' }] }
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: COLUMNS }),
    fieldMapping: FIELD_MAPPING,
    getViews: async () => [{ id: 'plan', name: 'Whole plan' }, { id: 'due', name: 'By due date' }],
    getView,
})
```

- A view's columns need only a `name`; the rest comes from the store's columns.
- Set sorting, filters and quick find on `provider`. From the view's `data` the grid itself reads only `isFlatList`.
- Quick find searches the subject only, until `setQuickFindColumns` names more.
- A search or filter keeps the parents of matching tasks, in italics.
- `PATH_COLUMN_NAME` is a column with the names of the parents, for flat lists.
- `defaultExpandedLevel`: `-1` all collapsed (default), `0` the top tasks open, `1` two levels. It applies until the user opens or closes something in that view.
- `rootTaskId` in the load result shows only the subtree under that task. The store must load the task too.
- All tasks load at once; there is no paging. `<TaskGrid.DatasetControl.PageSizeSwitcher />` shows their count.
- `<TaskGrid.DatasetControl.Settings />` is a menu with Show hierarchy and Hide inactive tasks (`enableShowHierarchy={false}`, `enableHideInactiveTasks={false}` leave one out). From code: `taskRuntime.setFlatList(true)`, `provider.setInactiveTasksHidden(true)`.

## Dates and durations

- Values are ISO strings. A bare date (`'2026-01-05'`) needs `metadata: { Behavior: DateTimeBehavior.DateOnly }` on its column, as above. For a date-only column the end date is the last day of the task.
- `duration` is in minutes. How long a day is: the column's metadata `HoursPerDay`, else `hoursPerDay` in the load result, else 24. Set `hoursPerDay: 8` so that "3 days" is 24 working hours.
- The grid does not keep start, end and duration in step, does not roll subtasks up into parents and does not move successors. Only the chart writes all three when a bar is dragged. Do the rest where the tasks are saved, and report the changed rows (`talxis-frontend-task-stores.md`, "Show what the server changed").

## Add people, tags, checklists and more columns

Each module below goes into `TaskGrid.DatasetControl.modules`. Its columns show when a view lists them by name, or when the user adds them in Edit columns, so use `getViews` and `getView`. Their values load after the tasks. The memory variants are shown here; the Dataverse variants and your own backend are in `talxis-frontend-task-stores.md` ("Keep module data in your backend").

| Module | Memory variant | Adds |
|---|---|---|
| People, tags, any many-to-many | `createMemoryLookupManyModule` | A column of pills with a picker and a filter |
| Users' own columns | `createMemoryCustomColumnsModule` | Add custom column, and Delete custom column on each, in Edit columns |
| Checklists | `createMemoryTaskChecklistModule` | `TASK_CHECKLIST_COLUMN_NAME`: done / total, read-only |
| Dependencies | `createMemoryDependenciesModule` | `PREDECESSORS_COLUMN_NAME`, `SUCCESSORS_COLUMN_NAME`: counts, read-only. The chart draws and edits the links |
| Templates | `createMemoryTemplatesModule` | New becomes Task / From template, and so does **+**. Save as template in the ribbon with one task selected. Needs `enableCreation` |
| The project | `createMemoryProjectModule` | Its dates as markers in the chart, `{{ project.id }}` in FetchXML |

```tsx
import { createMemoryCustomColumnsModule, createMemoryDependenciesModule, createMemoryLookupManyModule, createMemoryProjectModule, createMemoryTaskChecklistModule, createMemoryTemplatesModule, MemoryTable, PREDECESSORS_COLUMN_NAME, TASK_CHECKLIST_COLUMN_NAME } from '@talxis/frontend'
import type { ICustomColumnRow, ICustomColumnValuesRow, IMemoryLookupManyValues, IMemoryProject, IMemoryTaskChecklistItem, IMemoryTemplate, ITaskDependency } from '@talxis/frontend'
import { DatasetConstants } from '@talxis/frontend/data'
import type { IRawRecord } from '@talxis/frontend/data'

const people = new MemoryTable<IRawRecord>({ idKey: 'personid', rows: [{ personid: 'alba', name: 'Alba Reyes' }, { personid: 'finn', name: 'Finn Walker' }] })
const assigned = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId', rows: [
    { taskId: 'desks', values: { assignedto: [{ id: { guid: 'alba' }, etn: 'person', name: 'Alba Reyes' }] } },
] })

//a custom column's full name ends with the suffix
const BUDGET = 'budget' + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX
const customColumns = new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'budget', displayName: 'Budget', dataType: 'Currency', precision: 0 }] })
const customValues = new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId', rows: [{ taskId: 'desks', values: { [BUDGET]: 12000 } }] })

const items = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id', rows: [{ id: 'i1', taskId: 'desks', name: 'Measure the rooms', isCompleted: true }] })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: [{ id: 'd1', predecessorTaskId: 'lease', successorTaskId: 'desks', type: 'finishToStart' }] })
const templates = new MemoryTable<IMemoryTemplate>({ idKey: 'id', rows: [
    { id: 't1', name: 'Fit out a room', data: { subject: 'Fit out a room' }, children: [{ data: { subject: 'Paint' } }, { data: { subject: 'Furnish' } }] },
] })
const projects = new MemoryTable<IMemoryProject>({ idKey: 'id', rows: [{ id: 'p1', name: 'Contoso move', startDate: '2026-01-05', endDate: '2026-03-27' }] })

const controlModules = [
    createMemoryLookupManyModule({
        sources: { person: {
            records: people,
            metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] },
            columns: [{ name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true }],
        } },
        columns: { assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } } },
        values: assigned,
    }),
    createMemoryCustomColumnsModule({ columns: customColumns, values: customValues, enableCreation: true, enableDeletion: true }),
    createMemoryTaskChecklistModule({ items }),
    createMemoryDependenciesModule({ dependencies }),
    //tasks is the table the task store reads
    createMemoryTemplatesModule({ tasks, templates }),
    createMemoryProjectModule({ projects, projectId: 'p1' }),
]

const viewColumns = ['subject', 'assignedto', BUDGET, TASK_CHECKLIST_COLUMN_NAME, PREDECESSORS_COLUMN_NAME].map(name => ({ name }))
```

- `appearance` of a many-to-many column: `{ type: 'plain' }`, `{ type: 'people' }` (picture from the record's `imageurl`), `{ type: 'colorful' }` (colour from the record's `color`). They read the reference's `data`: `{ id, etn, name, data: row }`. Another property name goes in `imageUrlPropertyName` or `colorPropertyName`.
- Editing a many-to-many or a custom column needs `enableEditing` and `createTaskEditingModule()`, like any cell.
- A choice in a custom column (`dataType: 'OptionSet'`, `options: ['Low', 'High']`) holds the option's number, starting at 1.
- In the memory module, Add custom column adds a text column named "Custom column 1", with no dialog to rename it or change its type.
- Dependencies refuse a link to itself, a second link between the same two tasks and a cycle.

Read a module from code with `useDatasetControlModule('dependencies')` inside the control, or `taskRuntime.datasetControl.modules.find('dependencies')`. `IDependencies` has `getPredecessors(taskId)`, `getSuccessors(taskId)`, `createDependency({ predecessorTaskId, successorTaskId, type })` (`null` when refused), `updateDependency(id, { type })`, `deleteDependency(id)`, `reload()`. `ITemplates` has `createTasksFromTemplate(templateId, parentId?)`; `ILookupMany` has `getValue(taskId, columnName)` and `reload()`.

## Work with the tasks from your own code

`useTaskRuntime()` gives the `ITaskRuntime` to any component inside `TaskGrid.DatasetControl`.

```tsx
import { CommandBarButton } from '@fluentui/react'
import { useTaskRuntime } from '@talxis/frontend'

const PlanButtons = () => {
    const taskRuntime = useTaskRuntime()
    const provider = taskRuntime.getProvider()

    const move = async (getTarget: (taskId: string) => { taskId: string; position: 'below' | 'child' } | undefined) => {
        const [taskId] = provider.getSelectedRecordIds()
        const target = taskId ? getTarget(taskId) : undefined
        if (target && !taskRuntime.tasks.getMoveRefusal(taskId, target)) {
            await taskRuntime.tasks.move(taskId, target.taskId, target.position)
        }
    }
    const indent = () => move(taskId => {
        const { structure } = provider.getRecordTree()
        const previousId = structure.getNeighbours(taskId).previous?.getRecordId()
        const lastChildId = previousId && structure.getChildren(previousId).slice(-1)[0]?.getRecordId()
        return lastChildId ? { taskId: lastChildId, position: 'below' } : previousId ? { taskId: previousId, position: 'child' } : undefined
    })
    const outdent = () => move(taskId => {
        const parentTask = provider.getRecordTree().structure.getParent(taskId)
        return parentTask ? { taskId: parentTask.getRecordId(), position: 'below' } : undefined
    })
    const addSubtask = async () => {
        const [taskId] = provider.getSelectedRecordIds()
        await taskRuntime.tasks.create(taskId, { position: 'last', data: { subject: 'Check the work' } })
    }

    return <>
        <CommandBarButton text='Indent' iconProps={{ iconName: 'IncreaseIndentLegacy' }} onClick={indent} />
        <CommandBarButton text='Outdent' iconProps={{ iconName: 'DecreaseIndentLegacy' }} onClick={outdent} />
        <CommandBarButton text='Add a subtask' iconProps={{ iconName: 'Add' }} onClick={addSubtask} />
    </>
}
```

There is no built-in indent command or key. `'child'` puts the task first under its new parent, so the example goes below the last child.

| `taskRuntime.tasks` | Notes |
|---|---|
| `create(parentId?, { position?, data? })` | `position`: `'first'`, `'last'` or `{ before: siblingId }`; left out, the grid's `defaultCreatePosition` (`'first'`). Give dates in `data` when a Gantt should draw a bar. The new record, or `null` without `enableCreation` or when it failed |
| `move(taskId, targetId, 'above' \| 'below' \| 'child')` | `true`, or `null` when refused. Rejects when the save fails, after showing why |
| `getMoveRefusal(taskId, { taskId, position }?)` | `undefined` when it may move, else `'sorted'`, `'flatList'`, `'locked'`, `'pending'`, `'saving'`, `'ownSubtree'`, `'parentLocked'`, `'parentPending'` or `'parentSaving'` |
| `delete(taskIds)` | Asks first. Does nothing without `enableDeletion` |
| `open(taskIds)` | Opens them through the store |

| `taskRuntime` | |
|---|---|
| `getProvider()` | The `ITaskDataProvider`: every `IDataProvider` member (`talxis-frontend-records.md`, "The provider's members"), and the ones below |
| `getFieldMapping()`, `getHoursPerDay()`, `getView()` | |
| `isTaskLocked(taskId)`, `isCreationEnabled()`, `isEditingEnabled()`, `isDeletionEnabled()` | |
| `datasetControl`, `pcfContext`, `execute(operation, { loading?, error? })` | `execute` runs your work behind the loading cover and shows a failure in a dialog |
| `services.find('taskTree')` | While the grid is drawn: `revealTask(taskId)`, `editTaskSubject(taskId)` |

| Provider member | |
|---|---|
| `getAllRecords()` | Every task, whatever the view filters. `getRecords()` has the shown ones |
| `getRecordTree().structure` | `getChildren(id?)`, `getParent(id)`, `getAncestorIds(id)`, `getDescendants(id)`, `getNeighbours(id)` |
| `isRecordActive(id)`, `isTaskPending(id)` | Pending: shown, not created by the store yet |
| `synchronize()` | Asks the store what changed and shows it |
| `createTasksWith(parentId, create)` | Shows tasks your backend creates in one go |

Events: `provider.taskEvents.addEventListener(name, listener)` returns its remover.

| Event | Fires when |
|---|---|
| `onTasksCreated(records, parentId?)` | Tasks joined the tree, before the store has saved them |
| `onTasksDeleted(taskIds)` | Tasks left the tree |
| `onTaskMoved({ movingRecord, parentRecord, stackRank })` | A task was placed, before it saves |
| `onTasksUpdated(records)` | The store or a module changed rows. **Not** an edit in a cell: listen to the provider's `onAfterRecordSaved` |
| `onEditorClosed(taskIds)` | The store's form closed |
| `onTreeChanged()` | The shown tree changed |

## Change how it looks

Hooks and slots work as in every grid (`talxis-frontend-grid-customize.md`, `talxis-frontend-extending.md`). What is particular to tasks:

```tsx
import { ProgressIndicator } from '@fluentui/react'
import { TASK_COMMANDS_COLUMN_KEY, TaskGrid } from '@talxis/frontend'
import type { IDatasetControl, IGrid, ITaskViewData } from '@talxis/frontend'

const progress: React.ComponentProps<typeof TaskGrid.PercentCompleteCell>['components'] = {
    progress: { onRender: props => <ProgressIndicator className={props.className} barHeight={4} percentComplete={props.percent / 100} /> },
}

//TaskGrid.Root onSetup
const setUpGrid = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const done = colDefs.find(colDef => colDef.colId === 'done')
        if (done) {
            done.cellRendererParams = { ...done.cellRendererParams, components: progress }
        }
    })
    grid.cells.hooks.theme.add((builder, { record }) => {
        if (Number(record.getValue('status')) === 3) {
            builder.tint('#c19c00')
        }
    })
    //joins + in the row's menu
    grid.cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === TASK_COMMANDS_COLUMN_KEY) {
            result.commands.push({ key: 'copyLink', text: 'Copy link', iconName: 'Link', onExecute: () => navigator.clipboard.writeText(`${location.href}#${record.getRecordId()}`) })
        }
    })
}

//TaskGrid.DatasetControl onSetup
const setUpControl = (control: IDatasetControl<ITaskViewData>) => {
    control.modules.observe('taskRuntime', taskRuntime => {
        taskRuntime.hooks.ribbonCommandUi.add(command => {
            if (command.key === 'delete' && taskRuntime.getProvider().getSelectedRecordIds().length > 5) {
                command.disabled = true
            }
        })
        taskRuntime.settings.hooks.toggles.add(settings => settings.push({ key: 'compact', label: 'Compact rows', isChecked: isCompact, onChange: setIsCompact }))
    })
}
```

- `ribbonCommandUi` changes the look of the built-in ribbon items `new`, `edit` and `delete`. Commands of your own go through `control.ribbon.hooks.commands` (`talxis-frontend-dataset-control.md`).
- The task runtime does not exist yet inside `onSetup`; reach it through `control.modules.observe('taskRuntime', …)`.
- The subject column stays first and pinned, and draws `TaskGrid.TreeCell` (slots `indent`, `toggle`). The percent column draws `TaskGrid.PercentCompleteCell` (slot `progress`).
- In a grid cell, `useTaskGridService('taskExpansion')` has `isExpanded(id)`, `toggle(id)`, `expandLevel()`, `collapseLevel()`.

Slots of the modules, passed as `components` to their factory:

| Module | Key: slots |
|---|---|
| Lookup many | `cell`: `onRender`, `onRenderPill`, `onRenderOverflow`, `onRenderOverflowList`. `editor`: `onRender`, `onRenderPill`, `onRenderOption({ reference, text })`. `editorPopup`: `onRender`. `filter` |
| Checklist | `progress`: `onRender`, `onRenderIcon({ className, isCompleted })`, `onRenderText({ className, completedCount, totalCount })` |
| Dependencies | `count`: `onRender`, `onRenderIcon`, `onRenderArrow({ className, direction })`, `onRenderCount({ className, count })` |
| Templates | `selector`: `onRender`. `list`: `onRender`, `onRenderRecord({ className, style, text, iconName, onSelect })` |

The defaults are under the module's `Ui`, such as `TaskGrid.LookupMany.Ui.Pill` (`reference`, `color`, `onOpen`, `onRemove`) and `TaskGrid.TaskChecklist.Ui.Progress.Text`.

## Pitfalls

- **Edits vanish after a view switch or Refresh**: a `MemoryTable` was created inside `onLoad` or the component's body. Create the tables outside, or once in `useState(() => new MemoryTable(…))`.
- **Every task is grey and locked**: the rows have no `statecode: 0`. Add it, or map `stateCode` to a column where `0` means active.
- **Cells do not open an editor**: `enableEditing` is missing, or `createTaskEditingModule()` is. The grid checks `enableEditing` once, as it mounts.
- **An alert "Opening …"**: `MemoryTaskStore` has no form. Give it one (`talxis-frontend-task-stores.md`, "Open a task in your own form"), or set `enableNavigation={false}`.
- **A choice compares wrong**: option-set values can come back as text. Compare `Number(record.getValue('status'))`.
- **Licence**: the tree uses AG Grid Enterprise. Without a licence key it works with a watermark and console errors. Put `createLicenseModule({ key })` into `TaskGrid.Root.modules` (`talxis-frontend-grid.md`, licence).
