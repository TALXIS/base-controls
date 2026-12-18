# TaskGrid

`TaskGrid.DatasetControl` holds the task runtime (`ITaskRuntime`): it loads tasks from a task store (`ITaskStore`) into an `ITaskDataProvider`, keeps them as a tree by `parentId` and `stackRank`, and runs task modules such as dependencies, people and checklists. `TaskGrid.Root` goes in its `DatasetControl.Body` and draws the tasks as an AG Grid Enterprise tree, with a subject cell you can expand and a **+** commands column. `TaskGantt` (see `gantt.md`) draws the same tasks on a timeline beside it.

## Imports

```ts
//controls, stores, task modules, constants, hooks and every type below
import {
    TaskGrid, DatasetControl, useTaskRuntime, MemoryTable, MemoryTaskStore, DataverseTaskStore, StackRank, createTaskDraggingModule, createTaskEditingModule, createMemoryDependenciesModule, TASK_GRID_PRIORITY, TASK_COMMANDS_COLUMN_KEY,
} from '@talxis/base-controls'
import type { ITaskRuntime, ITaskStore, ITaskDataProvider, ITaskGridLoadResult, IFieldMapping, IDatasetControlModule, IGrid } from '@talxis/base-controls'
import type { IColumn, IRawRecord, IRecord, IRecordSaveOperationResult } from '@talxis/base-controls/data'
```

Every `create*Module` named under Modules, every `I…` type, `useTaskGridService`, `useDatasetControlModule`, `PATH_COLUMN_NAME`, `TASK_CHECKLIST_COLUMN_NAME`, `PREDECESSORS_COLUMN_NAME`, `SUCCESSORS_COLUMN_NAME`, `TASK_GRID_LABELS` and `TaskGrid.LookupMany.Ui.Pill` come from `@talxis/base-controls`.

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { App, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createTaskEditingModule, createTaskDraggingModule } from '@talxis/base-controls'
import type { IColumn, IRawRecord } from '@talxis/base-controls/data'

//a lookup value is an array with one reference
const parent = (id: string) => [{ id: { guid: id }, etn: 'task', name: '' }]

//outside the component: onLoad runs on every mount, the table keeps the edits
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'move', subject: 'Move office', parentid: null, stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-03-27', done: 30 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: parent('move'), stackrank: '0|100000:', statecode: 0, start: '2026-01-05', due: '2026-01-16', done: 100 },
    { taskid: 'desks', subject: 'Order desks', parentid: parent('move'), stackrank: '0|200000:', statecode: 0, start: '2026-01-19', due: '2026-01-30', done: 0 },
] })

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130 },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadTasks = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const controlModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule()]

const Plan = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={controlModules} enableCreation enableEditing enableDeletion height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End><TaskGrid.DatasetControl.Ribbon /><TaskGrid.DatasetControl.Settings /></DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={1} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Plan /></App>, document.getElementById('root'))
```

## API

### `TaskGrid.DatasetControl` (`React.ComponentProps<typeof TaskGrid.DatasetControl>`)

Takes every `DatasetControl` prop (`height`, `stateKey`, `onSetup`, `onReady`, `components`…; see `dataset-control.md`) except `onLoad` and `modules`, which it replaces.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `onLoad` | `(taskRuntime: ITaskRuntime) => ITaskGridLoadResult \| Promise<ITaskGridLoadResult>` | required | Runs on **every** mount: first load, view switch, Edit columns save. Build a new store each time over data kept outside |
| `modules` | `IDatasetControlModule[]` | `[]` | Task modules (below) and DatasetControl modules (`createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey })`) |
| `enableCreation` | `boolean` | `false` | New in the ribbon, **+** on rows, `tasks.create`, templates, Gantt drawing |
| `enableEditing` | `boolean` | `false` | Edit in the ribbon (`tasks.open`). Without it `TaskGrid.Root` drops its editing module; dragging and bar dragging refuse |
| `enableDeletion` | `boolean` | `false` | Delete in the ribbon, `tasks.delete` |
| `defaultCreatePosition` | `'first' \| 'last'` | `'first'` | Where a task created without `position` goes among its siblings |

Namespace parts: `TaskGrid.DatasetControl.Ribbon` (the props of `DatasetControl.Ribbon`; New / Edit / Delete, and Refresh reloads every module), `TaskGrid.DatasetControl.Settings`, `TaskGrid.DatasetControl.PageSizeSwitcher` (`DatasetControl.PageSizeSwitcher` with `enablePageSizeChange={false}`: the task count as plain text, since every task loads at once; takes `enableRecordCount` and `components.recordCount.onRender({ className, text })`).

### `ITaskGridLoadResult`

| Field | Type | Notes |
|---|---|---|
| `store` | `ITaskStore` | `MemoryTaskStore`, `DataverseTaskStore` or your own |
| `fieldMapping` | `IFieldMapping` | Below |
| `rootTaskId?` | `string` | Scopes the tree to the subtree under that task; the store must load it too. New tasks without a parent go under it |
| `hoursPerDay?` | `number` | Hours in a day of the `duration` column, unless its column metadata `HoursPerDay` says otherwise; default `24` |
| `getViews?` | `() => Promise<IDatasetControlView[]>` | With `getView`; omit both for one view |
| `getView?` | `(viewId, provider: ITaskDataProvider) => Promise<IDatasetControlViewDefinition<ITaskViewData>>` | Set sorting/filters on `provider`, return `{ columns, data? }`. `data: { isFlatList: true }` opens the view as a flat list |
| `setDefaultView?` | `(viewId) => Promise<void>` | |

### `IFieldMapping`

| Key | Required | Column holds |
|---|---|---|
| `parentId` | yes | Lookup to the parent task (`[{ id: { guid }, etn, name }]` or `null`) |
| `subject` | yes | Name; drawn by the tree cell |
| `stackRank` | yes | Order among siblings, text like `'0\|100000:'` (`StackRank.between(prev?, next?)` makes them) |
| `stateCode` | no, default `'statecode'` | `0` (compared with `==`) = active; anything else = inactive |
| `startDate`, `endDate` | no | Required by `TaskGantt` |
| `duration` | no | Minutes; written by the Gantt when mapped |
| `percentComplete` | no | 0-100; its column gets the progress cell |

### `TaskGrid.Root` (`ITaskGridProps`)

Every Grid prop (`onSetup`, `onReady`, `stateKey`, `components`, `height`…) except `modules`. Sets `enableZebra={false}` and `enableOptionSetColors` by default.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `modules` | `ITaskGridGridModule[]` | `[]` | Grid modules except `rowModel`, `editing`, `grouping`, `aggregation`, `taskTree` (the task grid owns them). Use `createTaskEditingModule()` for editing |
| `defaultExpandedLevel` | `number` | `-1` | `-1` all collapsed, `0` top-level tasks open, `1` two levels… |

Namespace parts: `TaskGrid.TreeCell`, `TaskGrid.ExpansionHeader`, `TaskGrid.TaskCommandsCell`, `TaskGrid.PercentCompleteCell`, `TaskGrid.Ui`, and the module namespaces `TaskGrid.Dependencies`, `TaskGrid.TaskChecklist`, `TaskGrid.LookupMany`, `TaskGrid.Templates`.

### `ITaskRuntime` (from `useTaskRuntime()`, `onLoad`, or `datasetControl.modules.get('taskRuntime')`)

```ts
interface ITaskRuntime extends IRuntime {           //lifecycle, loading, executor, notifications
    readonly tasks: ITaskActions
    readonly savingChains: ITaskSavingChains
    readonly settings: ITaskSettings                 //the toggles TaskGrid.DatasetControl.Settings shows
    readonly datasetControl: IDatasetControl<ITaskViewData>
    readonly pcfContext: IPcfContext
    readonly services: IServiceRegistry<ITaskRuntimeServiceMap> //provider once onLoad returned, taskTree while the grid is drawn
    readonly hooks: { ribbonCommandUi: IHookPoint<(command: IUiCommand) => void> } //items of TaskGrid.DatasetControl.Ribbon: 'new' | 'edit' | 'delete'
    getProvider(): ITaskDataProvider
    getFieldMapping(): IFieldMapping
    getView(): ITaskView | undefined
    isFlatList(): boolean; setFlatList(isFlatList: boolean): void
    isCreationEnabled(): boolean; isEditingEnabled(): boolean; isDeletionEnabled(): boolean
    isTaskLocked(taskId: string): boolean            //grid editing locks if present, else !editing || inactive
    getHoursPerDay(): number
    getLabels(set): ILabels                          //getLabels(TASK_GRID_LABELS).get('taskGrid.new')
    getRibbonCommands(commands: IUiCommand[]): IUiCommand[]
    execute(operation, { loading?: { message?, show? }, error?: { title?, rethrow? } }) //behind the overlay, failure in a dialog
}
```

`ITaskActions` (`taskRuntime.tasks`), each with its error shown and, except `create`, under the loading overlay:

| Method | Returns | Notes |
|---|---|---|
| `create(parentId?, { position?, data? })` | `Promise<IRecord \| null>` | `position`: `'first' \| 'last' \| { before: siblingId }`. `null` without `enableCreation`. Subject defaults to the no-name label. The new row shows the wait; opens the subject editor when editing is on |
| `open(taskIds)` | `Promise<IOpenTasksResult \| null>` | `store.openTasks`, then `synchronize` when non-null |
| `delete(taskIds)` | `Promise<void>` | Confirms (subtasks too); nothing without `enableDeletion` |
| `move(taskId, targetTaskId, 'above' \| 'below' \| 'child')` | `Promise<true \| null>` | |
| `getMoveRefusal(taskId, target?: { taskId, position })` | `TaskMoveRefusal \| undefined` | `'sorted' \| 'flatList' \| 'locked' \| 'pending' \| 'saving' \| 'ownSubtree' \| 'parentLocked' \| 'parentPending' \| 'parentSaving'` |
| `openRecord(ref, columnName?)` / `openRelatedRecord(ref, columnName)` | `Promise<void>` | |

`taskRuntime.savingChains`: `isTaskLocked(id)`, `isTaskSaving(id)`, `track(taskIds, op)`, `hooks.links((result: { linkedTaskIds }, { taskId }) => void)`, `events.onChainsChanged(taskIds)`. Runtime service `taskTree`: `{ isFlatList, setFlatList, revealTask(taskId), editTaskSubject(taskId) }`.

### `ITaskDataProvider` (extends `IDataProvider`)

```ts
interface ITaskDataProvider extends IDataProvider {
    readonly taskEvents: IEventSubscriber<ITaskDataProviderEvents>  //Events below
    readonly hooks: { availableColumns: IHookPoint<(columns: IColumn[], options?) => void> } //what Edit columns offers
    getAllRecords(): IRecord[]                     //every loaded task, whatever the view filters
    getRecordTree(): { view, structure }           //structure: getChildren(id), getParent(id), getAncestorIds(id) (top down to id),
                                                   //getDescendants(id), getNeighbours(id) => { previous?, next? }
    isRecordActive(id): boolean; areInactiveTasksHidden(): boolean; setInactiveTasksHidden(isHidden): Promise<void>
    getRootTaskId(); getHoursPerDay(); getFieldMapping(); getStore(); setQuickFindColumns(names: string[])
    createTask(parentId?, { position?, data? }): IRecord | null  //low level: no enableCreation check, no editor
    isTaskPending(id): boolean; whenTaskCreated(id)              //shown before the store answered
    moveTask(id, targetId, 'above' | 'below' | 'child'): IRecord | null
    getDeletion(ids): { deletableTaskIds, refusedTaskIds }; deleteTasks(ids)   //no confirm, no enableDeletion check
    createTasksWith(parentId, create, { position? })  //tasks your backend makes at once, as templates do
    updateTaskData(rawRecords: IRawRecord[])       //merges rows, keeps unsaved edits, fires onTasksUpdated
    synchronize()                                  //store.synchronize, then applies its rows
    addColumnHandler(handler); addRequiredColumn(column); addColumnMatcher(matcher); addLoadWaiter(waiter) //each returns its remover
    isColumnQueried(name): boolean
}
```

### Task stores

```ts
interface ITaskStore {
    load(provider): Promise<{ rawData: IRawRecord[], metadata: IMemoryProviderEntityMetadata /*PrimaryIdAttribute*/, columns: IColumn[] }> //every task
    getAvailableColumns(options?): Promise<IColumn[]>                  //what Edit columns offers
    getAvailableRelatedColumns(): Promise<IAvailableRelatedColumn[]>   //[] if none
    createTask({ parentRecord?, stackRank, data?, taskId? }): Promise<{ record: IRawRecord } | null> //already shown under taskId
    saveTask(task: IRecord): Promise<IRecordSaveOperationResult>       //edits and moves; { recordId, success: true, fields }
    deleteTasks({ taskIds, tree }): Promise<IDeleteTasksResult | null> //{ success, deletedTaskIds, errors? }; deepest level first
    canDeleteTask?(task: IRecord): boolean
    openTasks(taskIds): Promise<IOpenTasksResult | null>               //Edit; null = nothing changed
    openRelatedRecord(reference, columnName): Promise<void>            //lookup click
    synchronize?(): Promise<{ updatedRecords: IRawRecord[] }>          //rows your backend changed itself
}
```

`synchronize` runs after each successful save, create and delete, and after `openTasks` returns non-null.

`MemoryTable<TRow>` (from core): `new MemoryTable({ idKey, rows? })` structured-clones `rows`; `getRow(id)`, `getRows(predicate?)`, `insert(rows)` (replaces by id), `update(id, values)`, `delete(ids)`.

`MemoryTaskStore({ taskRuntime, tasks: MemoryTable<IRawRecord>, metadata, columns })`: everything in memory. `openTasks` and `openRelatedRecord` show an alert (`openTasks` returns `null`). No `synchronize`. A class with `protected _parameters`: extend it to log or override.

`DataverseTaskStore({ taskRuntime, fetchXml, hostRecord?, form? })`, which needs `window.Xrm` (level 3):
- `fetchXml` is a Liquid template over `project` (from a project module) and `hostRecord` (`IDataverseHostRecord { entityName, id?, data? }`). It picks which tasks load; columns come from the view.
- All records load with paging. `synchronize` re-reads tasks changed since the last read (`modifiedon`).
- New tasks get the host lookup when the FetchXML filters the root entity with `eq` on `{{ hostRecord.id }}`, and the project lookup when a project module has `entityName` (throws `taskGrid.projectLookupAmbiguous` if several lookups fit).
- `form: { editId?, bulkEditId?, getParameters?(operation: 'edit' | 'bulkEdit' | 'open', defaults: { pageInput, navigationOptions? }) }`. One task opens in a side dialog, several in bulk edit.
- Protected members can be overridden.

TALXIS = Dataverse tables of the TALXIS solution: use `DataverseTaskStore` over `talxis_projecttask` (map `parentId: 'talxis_parentprojecttaskid'`, `stackRank: 'talxis_stackrankstring'`, `subject: 'talxis_name'`, `startDate: 'talxis_estimatedstartdate'`, `endDate: 'talxis_estimatedenddate'`, `percentComplete: 'talxis_percentcomplete'`) with the `createTalxis*` modules.

### The tree, inactive tasks, settings

- The subject column draws `TaskGrid.TreeCell`. `PATH_COLUMN_NAME` (`'path__virtual'`) shows the ancestor path, for flat lists. The **+** column (`TASK_COMMANDS_COLUMN_KEY`) adds a subtask; module commands join it as a menu.
- Inactive tasks (`stateCode != 0`) are read-only and can be hidden, but can still be deleted.
- `TaskGrid.DatasetControl.Settings` props: `enableShowHierarchy` (default `true`), `enableHideInactiveTasks` (default `true`), `components?: { onRender }`. Its toggles are `taskRuntime.settings` (`ITaskSettings`): `hooks.toggles.add((settings: ITaskGridSetting[]) => void)` with `{ key, label, isChecked, onChange(isChecked) }`, and `getSettings(props)`, which takes the menu's props.
- In a task grid, `grid.provider` is the task provider, and the grid's services add `taskExpansion` (`isExpanded(id)`, `setExpanded(recordId, expanded)`, `toggle(id)`, `expandLevel()`, `collapseLevel()`, `canExpandLevel()`, `canCollapseLevel()`, `getExpandedIds()`, `events.onExpansionChanged({ recordIds, expanded })`). Read them in a cell with `useTaskGridService('taskExpansion')`.

## Modules

Three homes; a module in the wrong one fails to type-check or does nothing:

| Home | Holds | Typed by augmenting |
|---|---|---|
| `TaskGrid.DatasetControl.modules` | **Task modules** (data the tasks carry, whatever draws them) and DatasetControl modules (user queries) | `IDatasetControlModuleMap` in `'@talxis/base-controls'` |
| `TaskGrid.Root.modules` | **Grid modules**: `createTaskEditingModule()`, `createRowSelectionModule({ mode })`, `createFilteringModule()`, `createSortingModule()`, `createCellRangeSelectionModule()`, `createClipboardModule()`, `createLicenseModule({ key })` (see `grid.md`) | `IGridModuleMap` in `'@talxis/base-controls'` |
| `TaskGantt.Root.modules` | **Gantt modules** (see `gantt.md`) | `IGanttModuleMap` in `'@talxis/base-controls'` |

A task module's runtime object is read with `useDatasetControlModule('dependencies')`, `datasetControl.modules.get(name)` or `.find(name)` (undefined if absent).

Module columns load after the tasks; their cells stay locked until the values arrive (before the tasks, when a sort, filter or search uses the column). Values reload when a task's editor (`openTasks`) closes.

| Module (name) | Factory | Variants | Adds |
|---|---|---|---|
| Dragging (`'dragging'`) | `createTaskDraggingModule()` | — | Drag rows to reorder/reparent; needs `enableEditing` |
| Editing | `createTaskEditingModule()` | — | Grid module: `createEditingModule({ enableAutoSave: true })` |
| Project (`'project'`) | `createProjectModule({ createStore: taskRuntime => IProjectStore })` | `createMemoryProjectModule({ projects: MemoryTable<IMemoryProject>, projectId })` (dates ISO strings; throws if the id is missing), `createDataverseProjectModule({ entityName, id, startDateColumn?, endDateColumn?, columns? })` | `IProject`: `getId`, `getName`, `getEntityName`, `getStartDate`/`getEndDate` (Dayjs), `getData`. Feeds `{{ project.id }}`, Gantt markers, zoom to fit |
| Custom columns (`'customColumns'`) | `createCustomColumnsModule({ createStore, enableCreation?, enableEditing?, enableDeletion? })` | `createMemoryCustomColumnsModule({ columns: MemoryTable<ICustomColumnRow> /*idKey 'name'*/, values: MemoryTable<ICustomColumnValuesRow> /*idKey 'taskId'*/, enableCreation?, enableDeletion? })`, `createTalxisCustomColumnsModule({ entityName, definitionEntityName?, recordId?, navigationPropertyName?, enable… })` | User-defined columns. Row `{ name, displayName, dataType, isRequired?, precision?, options?: string[], createdOn? }`. `ICustomColumns`: `getColumns`, `isCustomColumn`, `getError`, `reload(taskIds?)` |
| Lookup many (`'lookupMany'`) | `createLookupManyModule({ columns, createStore, components? })` | `createMemoryLookupManyModule({ sources, values, columns, components? })`, `createDataverseLookupManyModule({ columns: { [n]: { displayName, entityName, appearance?, navigationPropertyName, fetchXml, select?, customIntersection?: { navigationPropertyName } } }, hostRecord?, components? })` | Several references per cell. Column `{ displayName, entityName, appearance? }`: `{ type: 'plain' }`, `{ type: 'colorful', colorPropertyName? }` (`'color'`), `{ type: 'people', imageUrlPropertyName? }` (`'imageurl'`) |
| Templates (`'templates'`) | `createTemplatesModule({ createStore, components? })` | `createMemoryTemplatesModule({ tasks /*the task table*/, templates: MemoryTable<IMemoryTemplate { id, name, data?, children? }> })` | From template (New, row **+**; needs `enableCreation`), Save as template. `ITemplates`: `createTasksFromTemplate(templateId, parentId?)`, `createTemplateFromTask(task)` |
| Task checklist (`'taskChecklist'`) | `createTaskChecklistModule({ createStore, components? })` | `createMemoryTaskChecklistModule({ items: MemoryTable<{ id, name, isCompleted, taskId }> })`, `createTalxisTaskChecklistModule()` (reads `talxis_checklistjson`) | Read-only column `TASK_CHECKLIST_COLUMN_NAME` (done/total). `ITaskChecklist`: `getError`, `reload` |
| Dependencies (`'dependencies'`) | `createDependenciesModule({ createStore, components? })` | `createMemoryDependenciesModule({ dependencies: MemoryTable<ITaskDependency> })`, `createDataverseDependenciesModule({ entityName, predecessorAttribute, successorAttribute, typeAttribute, dependencyTypeCodes: Record<number, TaskDependencyType> })`, `createTalxisDependenciesModule()` (`talxis_taskdependency`, codes 742070000-742070003 = FS, FF, SF, SS) | Columns `PREDECESSORS_COLUMN_NAME`, `SUCCESSORS_COLUMN_NAME`. Gantt links need it |

Store interfaces for your own backend (all methods async unless noted; each may have `destroy?()`):

```ts
IProjectStore        { loadProject(): Promise<{ id, name?, entityName?, startDate?: Dayjs, endDate?: Dayjs, data? }> }
ICustomColumnsStore  { loadColumns(); loadValues(taskIds): Map<taskId, IRawRecord>; saveValue(record, column, value);
                       createColumn(); updateColumn(name); deleteColumn(name) /* each returns string | null */ }
ILookupManyStore     { loadValues(taskIds): Map<taskId, { [column]: EntityReference[] }>; saveValue(taskId, column, refs);
                       createOptionsProvider({ record?, column, settings, taskRuntime }): IDataProvider | undefined /* sync */ }
ITemplatesStore      { createTemplatesProvider(): IDataProvider /* sync */; createTasks({ templateId, parentRecord?, stackRank, taskId? }): { records } | null;
                       createTemplate?({ name, tree, taskId }) }
ITaskChecklistStore  { loadItems(taskIds): Map<taskId, { id, name, isCompleted }[]> }
IDependenciesStore   { loadDependencies(taskIds): ITaskDependency[]; createDependency({ predecessorTaskId, successorTaskId, type }): ITaskDependency;
                       updateDependency(dependency); deleteDependency(id) }
```

`ITaskDependency { id, predecessorTaskId, successorTaskId, type: 'finishToStart' | 'startToStart' | 'finishToFinish' | 'startToFinish' }`. `IDependencies`: `events.onDependenciesChanged(taskIds)`, `getDependencies()` (every loaded one), `getPredecessors(taskId)`, `getSuccessors(taskId)`, `getError()`, `reload(taskIds?)`, `isEditable()` (= `enableEditing`), `canCreateDependency(predecessorTaskId, successorTaskId)`, `getCreateDependencyRefusal(predecessorTaskId, successorTaskId)` (`'self' | 'duplicate' | 'cycle'`), `createDependency({ predecessorTaskId, successorTaskId, type })` (`null` when refused), `updateDependency(id, { type })` and `deleteDependency(id)` (`false` when missing or not editable), `isDependencySaving(dependency)`, `isDependencyLocked(dependency)`. Successors join a task's saving chain.

`ILookupMany`: `getColumn(name)`, `getValue(taskId, column)`, `getError()`, `reload(taskIds?)`, `createOptionsProvider(record, column)`, filter state (`getFilterCondition(column)`, `setFilterCondition(column, condition | null)`, `getOpenFilter()`, `openFilter(column)`, `closeFilter()`, `events.onFilterChanged(column?)`). A value is `{ id: { guid }, etn, name, data? }`.

## Extension points

### Events

`taskRuntime.getProvider().taskEvents.addEventListener(name, fn)` returns its remover.

| Event | Signature | Fires when |
|---|---|---|
| `onTasksCreated` | `(records: IRecord[], parentId?: string)` | Tasks joined the tree (any source), before the store answered |
| `onTasksDeleted` | `(taskIds: string[])` | Tasks left the tree: deleted, or dropped by the store before they were created |
| `onTaskMoved` | `(parameters: ITaskMoveParameters)` | A task was placed, before its move saves |
| `onTasksUpdated` | `(records: IRecord[])` | `updateTaskData` or `synchronize` changed tasks. **Not** a cell edit: use the provider's `onRecordColumnValueChanged` |
| `onEditorClosed` | `(taskIds: string[])` | `openTasks` returned |
| `onTreeChanged` | `()` | Visible tree changed without new data (expand, hide inactive) |

### Hooks

| Hook point | Signature | Notes |
|---|---|---|
| `taskRuntime.hooks.ribbonCommandUi` | `(command: IUiCommand) => void` | Mutate `disabled`, `text`, `iconName`, `commands` of ribbon items |
| `control.ribbon.hooks.commands` (the DatasetControl's ribbon) | `(commands: IRibbonCommand[]) => void` | Push `{ id, label, icon: { name }, disabled?, onExecute }` |
| `grid.cells.hooks.commands` | `(result: { commands: IUiCommand[], overflowCommands: IUiCommand[] }, { record, columnName }) => void` | Row commands on `TASK_COMMANDS_COLUMN_KEY` |
| `grid.cells.hooks.theme` | `(builder, { record, columnName }) => void` | `builder.tint(hue, 'subtle' \| 'strong' \| 'solid')` |
| `grid.columns.hooks.definitions` | `(colDefs: ColDef[]) => void` | At the default priority it runs after the tree's own |
| `provider.hooks.availableColumns` | `(columns: IColumn[], options?) => void` | |
| `taskRuntime.settings.hooks.toggles` | `(settings: ITaskGridSetting[]) => void` | The toggles of `TaskGrid.DatasetControl.Settings` |
| `taskRuntime.savingChains.hooks.links` | `(result: { linkedTaskIds: string[] }, { taskId }) => void` | Tasks that stay locked while `taskId` saves |

`add(hook, priority?)`: a higher priority runs later; returns its remover.

### Slots

Cell slots go into `colDef.cellRendererParams.components` from a `columns.hooks.definitions` hook at the default priority. The components types are not exported: type one as `React.ComponentProps<typeof TaskGrid.PercentCompleteCell>['components']`.

| Cell (column) | Components type | Slots |
|---|---|---|
| `TaskGrid.TreeCell` (subject) | `ITreeCellComponents` (extends `IGridCellRendererComponents`) | `indent?: { onRender({ className, level, hasToggle }) }`, `toggle?` (`Grid.Grouping.Ui.Toggle` slots) |
| `TaskGrid.PercentCompleteCell` (`percentComplete`) | `IPercentCompleteCellComponents` | `progress?: { onRender({ className, percent /*0-100*/ }) }` |
| `TaskGrid.TaskCommandsCell` (**+**) | `ITaskCommandsCellComponents` | as `React.ComponentProps<typeof Grid.Cell.EmptyRenderer>['components']` |
| `TaskGrid.ExpansionHeader` | `IExpansionHeaderComponents` | `expandCollapse?` (`Grid.Grouping.Ui.ExpandCollapse` slots) |

Module slots (`components` of the factory):

| Module | Key | Slots |
|---|---|---|
| Lookup many | `cell` | `onRender({ className, rootRef, children })`, `onRenderPill(props)` (the props of `TaskGrid.LookupMany.Ui.Pill`), `onRenderOverflow({ className, count, list? })`, `onRenderOverflowList(HTMLAttributes)` |
| | `editor` | `onRender(ISelectRenderProps)`, `onRenderPill`, `onRenderOption({ reference, text })` |
| | `editorPopup` | `onRender({ className, rootRef, children })` |
| | `filter` | `Partial<IFilterComponents>`: `onRenderContainer`, `onRenderOperator`, `onRenderValue`, `onRenderText`, `callout`, `select`, `buttons` |
| Templates | `selector` | `onRender(HTMLAttributes)` |
| | `list` | `onRender({ className, recordCount, recordHeight, height, width, renderRecord(index, style) })`, `onRenderRecord({ className, style, text?, iconName?, onSelect })` |
| Task checklist | `progress` | `onRender(HTMLAttributes)`, `onRenderIcon({ className, isCompleted })`, `onRenderText({ className, completedCount, totalCount })` |
| Dependencies | `count` | `onRender`, `onRenderIcon({ className })`, `onRenderArrow({ className, direction: 'predecessors' \| 'successors' })`, `onRenderCount({ className, count })` |
| Settings | (prop) | `onRender({ className, text, isCompact, commands: IUiCommand[], disabled?, onMenuOpen? })` |

`React.ComponentProps<typeof TaskGrid.LookupMany.Ui.Pill>`: `{ reference, onOpen?, onRemove?, removeText?, color?, className?, components? }`; `TaskGrid.LookupMany.Ui.Pill` takes `components={{ onRenderLabel }}`. A slot's default is a leaf under the module's `Ui`, such as `TaskGrid.LookupMany.Ui.Pills.Overflow`, `TaskGrid.LookupMany.Ui.Select.Option`, `TaskGrid.Templates.Ui.RecordSelector.List.Record`, `TaskGrid.TaskChecklist.Ui.Progress.Text` and `TaskGrid.Dependencies.Ui.Count.Arrow`.

### Writing a module of your own

```ts
declare module '@talxis/base-controls' {
    interface IDatasetControlModuleMap { duplicate: void }
    interface IGridModuleMap { lateDueDates: void }
}
```

A task module: `{ name, priority?, onLoad(datasetControl, { signal }), onDestroy?(instance) }`. `onLoad` runs on every mount before the tasks load; what it returns is the module's runtime object. Get the runtime with `datasetControl.modules.get('taskRuntime')` (that module has priority -100, so it is there). Reach later things with `observe`, which calls back when they exist and runs the returned cleanup when they go:

- `taskRuntime.services.observe('provider', provider => cleanup)`
- `datasetControl.controls.observe('grid', grid => cleanup)` (while a `TaskGrid.Root` is drawn)
- `datasetControl.controls.observe('gantt', gantt => cleanup)`

A module column: `provider.addRequiredColumn(column)` (always loaded), `provider.hooks.availableColumns.add(cb)` (offered in Edit columns), `provider.addColumnHandler({ isHandledColumn, loadValues?, saveValue })`, and `provider.addColumnMatcher({ isHandledColumn, isMatchingCondition, isMatchingSearch })` for filter and search. A handler's `loadValues` runs during the task load.

## Recipes

To add a row command beside **+** (task module):

```tsx
const duplicateModule: IDatasetControlModule<'duplicate'> = {
    name: 'duplicate',
    onLoad: datasetControl => {
        const taskRuntime: ITaskRuntime = datasetControl.modules.get('taskRuntime')
        datasetControl.controls.observe('grid', grid => grid.cells.hooks.commands.add((result, { record, columnName }) => {
            const taskId = record.getRecordId()
            if (columnName !== TASK_COMMANDS_COLUMN_KEY || !taskRuntime.isCreationEnabled()) return
            result.commands.push({ key: 'duplicate', text: 'Duplicate', iconName: 'Copy', onExecute: async () => {
                const { structure } = taskRuntime.getProvider().getRecordTree()
                const { next } = structure.getNeighbours(taskId)
                await taskRuntime.tasks.create(structure.getParent(taskId)?.getRecordId(), {
                    position: next ? { before: next.getRecordId() } : 'last',
                    data: { subject: record.getValue('subject') + ' (copy)' },
                })
            } })
        }))
    },
}
```

To create, move or delete tasks from your own UI (inside `TaskGrid.DatasetControl`):

```tsx
const Toolbar = () => {
    const taskRuntime = useTaskRuntime()
    const addSubtask = async () => {
        const [taskId] = taskRuntime.getProvider().getSelectedRecordIds()
        await taskRuntime.tasks.create(taskId, { position: 'last', data: { subject: 'Check the work' } })
    }
    const moveUp = async () => {
        const [taskId] = taskRuntime.getProvider().getSelectedRecordIds()
        const { previous } = taskRuntime.getProvider().getRecordTree().structure.getNeighbours(taskId)
        if (previous && !taskRuntime.tasks.getMoveRefusal(taskId, { taskId: previous.getRecordId(), position: 'above' })) {
            await taskRuntime.tasks.move(taskId, previous.getRecordId(), 'above')
        }
    }
    return <><DefaultButton text='Add subtask' onClick={addSubtask} /><DefaultButton text='Up' onClick={moveUp} /></>
}
//selection needs createRowSelectionModule({ mode: 'single' | 'multiple' }) in TaskGrid.Root.modules
```

To add ribbon commands and change the built-in ones:

```tsx
const onSetup = (control: IDatasetControl<ITaskViewData>) => {
    control.ribbon.hooks.commands.add(commands => {
        const taskRuntime: ITaskRuntime = control.modules.get('taskRuntime')
        commands.push({ id: 'expandAll', label: 'Expand', icon: { name: 'ExploreContent' }, onExecute: async () => { /* … */ } })
    })
    control.modules.observe('taskRuntime', (taskRuntime: ITaskRuntime) => taskRuntime.hooks.ribbonCommandUi.add(item => {
        if (item.key === 'delete' && taskRuntime.getProvider().getSelectedRecordIds().length > 5) item.disabled = true
    }))
}
<TaskGrid.DatasetControl onSetup={onSetup} onLoad={loadTasks} enableDeletion>…</TaskGrid.DatasetControl>
```

To colour cells and replace the % done bar (grid `onSetup`):

```tsx
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const done = colDefs.find(colDef => colDef.colId === 'done')
        const components: React.ComponentProps<typeof TaskGrid.PercentCompleteCell>['components'] = {
            progress: { onRender: props => <ProgressIndicator className={props.className} barHeight={5} percentComplete={props.percent / 100} /> },
        }
        if (done) done.cellRendererParams = { ...done.cellRendererParams, components }
    })
    grid.cells.hooks.theme.add((builder, { record }) => {
        if (Number(record.getValue('status')) === 3) builder.tint('#c19c00')
    })
}
<TaskGrid.Root onSetup={onSetup} />
```

To show people in cells (`sources` maps an entity name to `{ records: MemoryTable, metadata, columns }` of the records offered):

```ts
const values = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId', rows: [{ taskId: 'desks', values: { assignedto: [{ id: { guid: 'p1' }, etn: 'person', name: 'Petra' }] } }] })
const lookupMany = createMemoryLookupManyModule({ sources: { person: { records: people, metadata: PERSON_METADATA, columns: PERSON_COLUMNS } }, values,
    columns: { assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } } } })
```

To add checklists and dependencies in memory (rows `{ id, taskId, name, isCompleted }` and `ITaskDependency`):

```ts
const controlModules = [createMemoryTaskChecklistModule({ items: checklistTable }), createMemoryDependenciesModule({ dependencies: dependencyTable })]
//view columns: TASK_CHECKLIST_COLUMN_NAME, PREDECESSORS_COLUMN_NAME, SUCCESSORS_COLUMN_NAME
```

To have a flat-list view sorted by date (inside `getView`):

```ts
getView: async (viewId, provider) => viewId === 'list'
    ? (provider.setSorting([{ name: 'start', sortDirection: 0 }]), { columns: [{ name: 'subject' }, { name: PATH_COLUMN_NAME }, { name: 'start' }], data: { isFlatList: true } })
    : { columns: [{ name: 'subject', visualSizeFactor: 280 }, { name: 'start' }, { name: 'due' }] },
```

To keep tasks behind your own API:

```ts
class ApiTaskStore implements ITaskStore {
    async load(): Promise<ITaskLoadResult> {
        return { rawData: (await api.getTasks()).map(toRow), metadata: { PrimaryIdAttribute: 'id', LogicalName: 'apitask' }, columns: COLUMNS }
    }
    async getAvailableColumns() { return COLUMNS }
    async getAvailableRelatedColumns() { return [] }
    async createTask(p: ITaskCreateParameters): Promise<ITaskCreateResult> {
        return { record: toRow(await api.createTask({ id: p.taskId, title: p.data?.title, parentId: p.parentRecord?.getRecordId() ?? null, rank: p.stackRank })) }
    }
    async saveTask(task: IRecord): Promise<IRecordSaveOperationResult> {
        await api.updateTask(toApiTask(task))
        return { recordId: task.getRecordId(), success: true, fields: task.getFields().filter(f => f.isDirty()).map(f => f.getColumn().name) }
    }
    async deleteTasks(p: ITaskDeleteParameters): Promise<IDeleteTasksResult> {
        await api.deleteTasks(p.taskIds)
        return { success: true, deletedTaskIds: p.taskIds }
    }
    async synchronize(): Promise<ITaskChanges> { return { updatedRecords: (await api.getChangedTasks()).map(toRow) } }
    async openTasks() { return null }
    async openRelatedRecord() { }
}
//toRow writes the parent as [{ id: { guid: parentId }, etn: 'apitask', name: '' }] or null, and state 0 while active
```

## Pitfalls

- **Data lost on view switch**: `onLoad` runs on every mount. Create every `MemoryTable` (tasks and module tables) outside the component or in `useMemo`, never inside `onLoad`.
- **Module in the wrong prop**: task modules in `TaskGrid.DatasetControl.modules`, grid modules in `TaskGrid.Root.modules`, Gantt modules in `TaskGantt.Root.modules`. `createTaskEditingModule()` is a grid module.
- **No editing, nothing happens**: `TaskGrid.Root` drops its editing module unless `enableEditing`; dragging refuses without it. `tasks.create` resolves `null` without `enableCreation`; `tasks.delete` does nothing without `enableDeletion`.
- **Parent value shape**: the `parentId` column holds `[{ id: { guid }, etn, name }]` or `null`, not a bare id.
- **Ranks**: give siblings distinct `stackRank` strings; generate new ones with `StackRank.between(prevRank, nextRank)`.
- **Drag/move refused**: while sorted by a column other than `stackRank`, in a flat list, or while the task or its target parent is locked, pending or saving. Ask `tasks.getMoveRefusal` first.
- **Every task read-only**: a task is active only when its `stateCode` value `== 0`; a row without the column or with `null` is inactive. Give every row `statecode: 0` (or map `stateCode` to your column).
- **Option-set values come back as strings**: compare with `Number(record.getValue('status'))`.
- **`onTasksUpdated` misses cell edits**: subscribe to the provider's `onRecordColumnValueChanged` or `onAfterRecordSaved`.
- **Slots overwritten**: keep `columns.hooks.definitions` hooks at the default priority so the tree's own renderer assignment runs first, and spread `cellRendererParams`.
- **Ribbon hooks**: add them from `TaskGrid.DatasetControl`'s `onSetup` through `control.ribbon.hooks` and `control.modules.observe('taskRuntime', …)`; the runtime does not exist yet in `onSetup`.
- **Module column never shows**: a module column (`assignedto`, `TASK_CHECKLIST_COLUMN_NAME`…) shows only when a view lists it by name or the user adds it in Edit columns.
- **Custom column names**: the full column name is `name + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX` (from `@talxis/base-controls/data`).
- **AG Grid Enterprise**: the tree uses Enterprise modules; pass your license key with `createLicenseModule({ key })` in `TaskGrid.Root.modules` in production.
