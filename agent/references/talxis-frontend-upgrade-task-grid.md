# Upgrade the task grid from 1.x

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers what became of `<TaskGrid descriptor>`, its descriptors, strategies and modules of `@talxis/base-controls` 1.x.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when 1.x code renders `<TaskGrid descriptor={…}>` or has a class for it: a descriptor, a task strategy, a module strategy, a grid customizer. Packages, imports and changed record values come first, in `talxis-frontend-upgrade.md`. The task grid as it is: `talxis-frontend-task-grid.md`; its stores: `talxis-frontend-task-stores.md`. The chart, `TaskGantt`, is new in 2.x and has no 1.x code: `talxis-frontend-gantt.md`.

| 1.x | 2.x |
|---|---|
| One component, configured by a descriptor | `TaskGrid.DatasetControl` holds the tasks, `TaskGrid.Root` in its body draws them. You place the header parts yourself |
| `onInitialize` of the descriptor, and the task strategy | `onLoad(taskRuntime)`, which returns a store, the field mapping and the views |
| `gridParameters` flags | Props, modules and header parts |
| `modules: { onGet…Module }` | The `modules` prop of `TaskGrid.DatasetControl` |
| Service locator, `onReady`, event props | `useTaskRuntime()`, and `onSetup` |

## A task grid in memory

```tsx 1.x
const descriptor = new MemoryTaskGridDescriptor({ height: '600px', onInitialize: async () => ({
    records: TASKS, metadata: METADATA,
    fieldMapping: { subject: 'subject', parentId: 'parentid', stackRank: 'stackrank', stateCode: 'statecode' },
    systemQueries: [{ id: 'all', name: 'All tasks', columns: COLUMNS, quickFindColumns: ['subject'] }],
    gridParameters: {
        enableTaskCreation: true, enableTaskEditing: true, enableTaskDeletion: true, enableRowDragging: true, enableSorting: true,
        enableQuickFind: true, enableViewSwitcher: true, enableEditColumns: true, enableShowHierarchyToggle: true,
    },
    modules: { onGetChecklistModule: ({ services }) => createChecklistModule({ services,
        strategy: new MemoryChecklistStrategy({ items: { t2: [{ id: 'i1', name: 'Count the desks', isCompleted: true }] }, services }) }) },
}) })

<TaskGrid descriptor={descriptor} />
```

```tsx
import ReactDOM from 'react-dom'
import {
    App, createMemoryTaskChecklistModule, createRowSelectionModule, createSortingModule, createTaskDraggingModule, createTaskEditingModule, DatasetControl,
    type IMemoryTaskChecklistItem, type ITaskGridLoadResult, type ITaskRuntime, MemoryTable, MemoryTaskStore, TASK_CHECKLIST_COLUMN_NAME, TaskGrid,
} from '@talxis/frontend'
import type { IColumn, IRawRecord } from '@talxis/frontend/data'

const METADATA = { PrimaryIdAttribute: 'taskid', PrimaryNameAttribute: 'subject', LogicalName: 'task' }
const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: { Behavior: 2 }, visualSizeFactor: 120 },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

//outside the component: onLoad runs on every mount, and the tables keep the edits
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 't1', subject: 'Move the office', parentid: null, stackrank: '0|100000:', statecode: 0, due: '2026-03-27' },
    { taskid: 't2', subject: 'Order desks', parentid: [{ id: { guid: 't1' }, etn: 'task', name: '' }], stackrank: '0|100000:', statecode: 0, due: '2026-01-30' },
] })
const items = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id', rows: [{ id: 'i1', taskId: 't2', name: 'Count the desks', isCompleted: true }] })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: METADATA, columns: COLUMNS }),
    fieldMapping: { subject: 'subject', parentId: 'parentid', stackRank: 'stackrank', stateCode: 'statecode' },
    getViews: async () => [{ id: 'all', name: 'All tasks' }],
    getView: async (_viewId, provider) => {
        provider.setQuickFindColumns(['subject'])
        return { columns: [{ name: 'subject' }, { name: 'due' }, { name: TASK_CHECKLIST_COLUMN_NAME }] }
    },
})

const controlModules = [createTaskDraggingModule(), createMemoryTaskChecklistModule({ items })]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]

const Tasks = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={controlModules} enableCreation enableEditing enableDeletion height='600px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
            <DatasetControl.QuickFind />
            <DatasetControl.EditColumns />
            <TaskGrid.DatasetControl.Settings enableHideInactiveTasks={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root modules={gridModules} enableNavigation={false} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <TaskGrid.DatasetControl.PageSizeSwitcher />
    </DatasetControl.Footer>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Tasks /></App>, document.getElementById('root'))
```

Two things 1.x always had are parts you add now: row selection (without it the ribbon's Edit and Delete have no tasks to work on) and the number of tasks in the footer.

| 1.x `gridParameters` and descriptor | 2.x |
|---|---|
| `enableTaskCreation`, `enableTaskDeletion` | `enableCreation`, `enableDeletion` of `TaskGrid.DatasetControl` |
| `enableTaskEditing` | `enableEditing`, and `createTaskEditingModule()` in `TaskGrid.Root` |
| `enableInlineCreation` | The **+** on a row comes with `enableCreation` |
| `enableRowDragging` | `createTaskDraggingModule()` in `TaskGrid.DatasetControl`; needs `enableEditing` |
| `enableQuickFind`, `enableViewSwitcher`, `enableEditColumns` | `<DatasetControl.QuickFind />`, `<DatasetControl.ViewSwitcher />`, `<DatasetControl.EditColumns />` |
| `enableShowHierarchyToggle`, `enableHideInactiveTasksToggle` | `<TaskGrid.DatasetControl.Settings />`. Both are on; `enableShowHierarchy={false}`, `enableHideInactiveTasks={false}` |
| `enableEditColumnsScopeSelector` | None: it shows when the store has related columns |
| `enableSorting`, `enableFiltering` | `createSortingModule()`, `createFilteringModule()` in `TaskGrid.Root` |
| `enableNavigation` | The same prop of `TaskGrid.Root`, but **on** when left out |
| `rowHeight` | The same prop of `TaskGrid.Root` |
| `agGridLicenseKey` | `createLicenseModule({ key })` in `TaskGrid.Root` |
| `height` | `height` of `TaskGrid.DatasetControl` |
| `onGetControlId` | `stateKey` |

A saved query becomes an entry of `getViews` and a branch in `getView(viewId, provider)`: `columns` are returned, `sorting`, `filtering` and `quickFindColumns` are set on `provider` (`setSorting`, `setFiltering`, `setQuickFindColumns`), and `isFlatListEnabled: true` is returned as `data: { isFlatList: true }`. Without `getViews` every column of the store shows that is not hidden.

## A task grid over Dataverse

```tsx 1.x
new DataverseTaskGridDescriptor({ height: '600px', onInitialize: async () => ({
    baseFetchXml: FETCH_XML,
    fieldMapping: { subject: 'talxis_name', parentId: 'talxis_parentprojecttaskid', stackRank: 'talxis_stackrankstring', projectId: 'talxis_projectid' },
    systemQueries: [openTasks], userId,
    projectRecord: { entityName: 'talxis_project', id: projectId }, sourceRecord: { entityName: 'account', id: accountId },
    onCreateTaskStrategy: ({ services, fetchXml, projectRecord, sourceRecord }) => new DataverseTaskStrategy({ services,
        onInitialize: async () => ({ fetchXml, projectRecord, sourceRecord, editFormId: FORM_ID }),
        onGetNewTaskDefaults: () => ({ talxis_priority: 2 }) }),
    modules: {
        onGetDependenciesModule: ({ services }) => createDependenciesModule({ strategy: new TalxisTaskDependencyStrategy({ services }), services }),
        onGetLookupManyModule: ({ services, projectRecord }) => createLookupManyModule({ services,
            createDataProvider: parameters => DataverseLookupManyDataProviderFactory.create({ ...parameters, projectRecord }) }),
        onGetUserQueriesModule: ({ services }) => createUserQueryModule({ services, enableQueryManager: true, enableSaveAsNewQuery: true,
            strategy: new TalxisUserQueryStrategy({ entityName: 'talxis_projecttask', recordId: projectId, ownerId: userId, services }) }),
    },
}) })
```

```tsx
import {
    createDataverseLookupManyModule, createDataverseProjectModule, createRowSelectionModule, createTalxisDependenciesModule, createTalxisUserQueriesModule,
    createTaskEditingModule, DatasetControl, DataverseTaskStore, type ITaskCreateParameters, type ITaskGridLoadResult, type ITaskRuntime, type ITaskViewData, TaskGrid,
} from '@talxis/frontend'
import * as React from 'react'

const FETCH_XML = `<fetch><entity name="talxis_projecttask"><filter>
    <condition attribute="talxis_projectid" operator="eq" value="{{ project.id }}" />
    <condition attribute="talxis_accountid" operator="eq" value="{{ hostRecord.id }}" />
</filter></entity></fetch>`
const USERS_XML = '<fetch><entity name="systemuser"><attribute name="fullname" /></entity></fetch>'
const FORM_ID = '5b0c1d2e-0000-0000-0000-000000000001'

class ProjectTaskStore extends DataverseTaskStore {
    //1.x onGetNewTaskDefaults
    async createTask(parameters: ITaskCreateParameters) {
        return super.createTask({ ...parameters, data: { talxis_priority: 2, ...parameters.data } })
    }
}

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

export const ProjectTasks = (props: { projectId: string; accountId: string; userId: string }) => {
    const { projectId, accountId, userId } = props

    const controlModules = React.useMemo(() => [
        createDataverseProjectModule({ entityName: 'talxis_project', id: projectId }),
        createTalxisDependenciesModule(),
        createDataverseLookupManyModule({ columns: {
            assignees: { displayName: 'Assignees', entityName: 'systemuser', navigationPropertyName: 'talxis_projecttask_systemuser', fetchXml: USERS_XML, appearance: { type: 'people' } },
        } }),
        createTalxisUserQueriesModule<ITaskViewData>({ entityName: 'talxis_projecttask', recordId: projectId, ownerId: userId, enableManageViews: true, enableSaveAsNewView: true }),
    ], [])

    const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new ProjectTaskStore({ taskRuntime, fetchXml: FETCH_XML, hostRecord: { entityName: 'account', id: accountId }, form: { editId: FORM_ID } }),
        fieldMapping: { subject: 'talxis_name', parentId: 'talxis_parentprojecttaskid', stackRank: 'talxis_stackrankstring' },
        getViews: async () => [{ id: 'open', name: 'Open tasks' }],
        getView: async () => ({ columns: [{ name: 'talxis_name', visualSizeFactor: 280 }, { name: 'assignees' }] }),
    })

    return <TaskGrid.DatasetControl onLoad={loadTasks} modules={controlModules} enableCreation enableEditing enableDeletion height='600px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher><DatasetControl.UserQueries.Root /></DatasetControl.ViewSwitcher>
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End><TaskGrid.DatasetControl.Ribbon /></DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <TaskGrid.Root modules={gridModules} />
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
}
```

- **In every FetchXML `{{ currentRecord.… }}` is `{{ hostRecord.… }}`.** An old name gives an empty value, not an error.
- 1.x read the project and the source record itself. Now `project` has `id`, `name` and the `columns` you name in `createDataverseProjectModule`; `hostRecord` has `id`, `entityName` and the `data` you pass.
- `fieldMapping.projectId` is gone. A new task gets its lookups to the project and the host record when the FetchXML filters by them with `eq`.
- `editFormId`, `bulkEditFormId` are `form: { editId, bulkEditId }`; `onGetFormParameters` is `form.getParameters`. `rootTaskId` is returned from `onLoad`.
- A lookup-many column is no longer set up by the view column's metadata: declare it in `columns` with the relationship's `navigationPropertyName` and the FetchXML of its options.
- Views saved by users in 1.x keep their columns, sorting, filters and search. Their flat list setting is lost.
- `modules` is read once. When the project changes, give the component a new `key`.

## Modules

Each builder becomes one object in `modules` of `TaskGrid.DatasetControl`. A module's column shows only in a view that lists it.

| 1.x strategy or provider | 2.x module | Data |
|---|---|---|
| `MemoryTaskDependencyStrategy` | `createMemoryDependenciesModule({ dependencies })` | `MemoryTable<ITaskDependency>` |
| `DataverseTaskDependencyStrategy` | `createDataverseDependenciesModule({ entityName, predecessorAttribute, successorAttribute, … })` | |
| `TalxisTaskDependencyStrategy` | `createTalxisDependenciesModule()` | The same table |
| `MemoryChecklistStrategy` | `createMemoryTaskChecklistModule({ items })` | From `{ [taskId]: items }` to rows with a `taskId` |
| `TalxisChecklistStrategy` | `createTalxisTaskChecklistModule()` | The same column |
| `MemoryTemplateDataProvider` | `createMemoryTemplatesModule({ tasks, templates })` | From `{ records, children }` to rows `{ id, name, data?, children? }` |
| `MemoryLookupManyDataProviderFactory` | `createMemoryLookupManyModule({ sources, values, columns })` | The values leave the task rows: `values` has rows `{ taskId, values: { [column]: references } }` |
| `DataverseLookupManyDataProviderFactory` | `createDataverseLookupManyModule({ columns, hostRecord? })` | The same relationship |
| `TalxisCustomColumnsStrategy` | `createTalxisCustomColumnsModule({ entityName, recordId?, … })` | The same tables |
| `TalxisUserQueryStrategy` | `createTalxisUserQueriesModule({ entityName, recordId?, ownerId? })` | The same table |
| `MemoryUserQueryStrategy` | `createLocalStorageUserQueriesModule({ storageKey })` | Kept in the browser; there is no store in memory |
| `DataverseTemplateDataProvider` | None; write an `ITemplatesStore` | |

The flags are renamed: `enableCustomColumnCreation`, `…Editing`, `…Deletion` are `enableCreation`, `enableEditing`, `enableDeletion`; `enableQueryManager`, `enableSaveAsNewQuery`, `enableSaveQueryChanges` are `enableManageViews`, `enableSaveAsNewView`, `enableSaveChanges`. A complete example of each memory module: `talxis-frontend-task-grid.md`, "Add people, tags, checklists and more columns".

### Your own strategy

A strategy becomes a store, created per mount by `createStore`:

```tsx 1.x
class ApiChecklistStrategy implements IChecklistStrategy {
    async onGetChecklistItems({ taskIds }: { taskIds: string[] }) { return getChecklists(taskIds) }
}
createChecklistModule({ strategy: new ApiChecklistStrategy(), services })
```

```tsx
class ApiChecklistStore implements ITaskChecklistStore {
    private _getChecklists: (taskIds: string[]) => Promise<{ [taskId: string]: ITaskChecklistItem[] }>

    constructor(getChecklists: (taskIds: string[]) => Promise<{ [taskId: string]: ITaskChecklistItem[] }>) {
        this._getChecklists = getChecklists
    }

    async loadItems(taskIds: string[]) {
        return new Map(Object.entries(await this._getChecklists(taskIds)))
    }
}

const checklistModule = createTaskChecklistModule({ createStore: () => new ApiChecklistStore(async () => ({})) })
```

| 1.x | 2.x | Methods |
|---|---|---|
| `IChecklistStrategy`, `createChecklistModule` | `ITaskChecklistStore`, `createTaskChecklistModule` | `loadItems` returns a `Map` |
| `ITaskDependencyStrategy`, `createDependenciesModule` | `IDependenciesStore`, the same name | `onGetDependencies` is `loadDependencies`. New and required: `createDependency`, `updateDependency`, `deleteDependency`, used by the chart |
| `ICustomColumnsStrategy`, `createCustomColumnsModule` | `ICustomColumnsStore`, the same name | `loadColumns`, `loadValues`, `saveValue`, `createColumn`, `updateColumn`, `deleteColumn` |
| `createLookupManyModule({ createDataProvider })` | `ILookupManyStore`, the same name | `loadValues`, `saveValue`, `createOptionsProvider` |
| `TemplateDataProviderBase`, `ITemplateDataProvider`, `createTemplateModule` | `ITemplatesStore`, `createTemplatesModule` | `createTemplatesProvider`, `createTasks`, `createTemplate?` |
| `IUserQueryStrategy`, `createUserQueryModule` | `IUserQueriesStore`, `createUserQueriesModule` | `getViews`, `getView`, `createView`, `updateView`, `createManageProvider`, `setDefaultView?` |

## Your own task strategy

`ITaskDataProviderStrategy` is `ITaskStore`. A subclass of `MemoryTaskStrategy` or `DataverseTaskStrategy`, and every `on…` hook given to one, is a subclass of `MemoryTaskStore` or `DataverseTaskStore` that overrides the method, as `ProjectTaskStore` does above. `MemoryTaskActions` and `DataverseTaskActions` are the `super` call.

| 1.x strategy | 2.x store |
|---|---|
| `onInitialize` | `load(provider)` |
| `onRecordSave(record)`, `onMoveTask` | `saveTask(task)`. A move changes the parent and the rank, and is saved like an edit |
| `onCreateTask` | `createTask({ taskId, parentRecord?, stackRank, data? })`, which returns `{ record }`. The rank is worked out for you |
| `onDeleteTasks`, called once with the tasks the user picked | `deleteTasks({ taskIds, tree })`, called once for each level of the tree, deepest first, with the subtasks among them |
| `onOpenDatasetItems(references, isTaskEntity)` | `openTasks(taskIds)`, and `openRelatedRecord(reference, columnName)` for lookups |
| `onGetRawRecords`, and `updatedRecords` of a result | `synchronize()`, called after every save |
| `onGetAvailableColumns`, `onGetAvailableRelatedColumns` | `getAvailableColumns`, `getAvailableRelatedColumns` |
| `onGetRootTaskId` | `rootTaskId` in the result of `onLoad` |
| `onIsRecordActive` | None: a task is active when its `stateCode` column is `0`. Map another column, or fill it in `load` |

A whole store over your own API: `talxis-frontend-task-stores.md`, "Save to your own API".

## Grid customizer

`createGridCustomizerModule` and `IGridCustomizerStrategy` are hooks on the grid, added in `onSetup` of `TaskGrid.Root`.

```tsx 1.x
createGridCustomizerModule({ strategy: {
    onGetColumnDefinitions: colDefs => colDefs.map(colDef => colDef.colId === 'due' ? { ...colDef, width: 160 } : colDef),
    onGetRowClassRules: rules => ({ ...rules, late: params => new Date(params.data!.getValue('due')) < new Date() }),
} })
```

```tsx
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const due = colDefs.find(colDef => colDef.colId === 'due')
        if (due) {
            due.width = 160
        }
    })
    grid.rows.addRowClass('late', ({ record }) => {
        const due: Date | null = record.getValue('due')
        return !!due && due < new Date()
    })
}
```

`IGridCustomizer.getGridApi()` is `grid.services.observe('gridApi', gridApi => { … })`, `getTaskDataProvider()` is `grid.provider`. `registerExpressionDecorator` has no successor; most of what it did is a hook now: `talxis-frontend-grid-customize.md`.

## Services, events and labels

```tsx 1.x
<TaskGrid descriptor={descriptor} labels={{ new: 'Add task' }}
    onTasksCreated={(records, parentId) => track(records, parentId)}
    onError={(error, message) => console.warn(message, error)} />

const services = useTaskGridServices()
services.get('taskDataProvider').getRecordTree()
services.find('dependenciesModule')?.provider.getDependencies()
```

```tsx
const LABELS = { 'taskGrid.new': 'Add task' }

const onSetup = (control: IDatasetControl<ITaskViewData>) => {
    control.modules.observe('taskRuntime', taskRuntime => {
        const stopErrors = taskRuntime.executor.events.addEventListener('onExecuteFailed', (error, title) => console.warn(title, error))
        const stopTasks = taskRuntime.services.observe('provider', provider =>
            provider.taskEvents.addEventListener('onTasksCreated', records => console.log(records.length)))
        return () => {
            stopErrors()
            stopTasks()
        }
    })
}

const TrackedTasks = (props: { onLoad: (taskRuntime: ITaskRuntime) => ITaskGridLoadResult }) => <LabelsProvider labels={LABELS}>
    <TaskGrid.DatasetControl onLoad={props.onLoad} onSetup={onSetup}>
        <DatasetControl.Header><DependencyCount /></DatasetControl.Header>
        <DatasetControl.Body><TaskGrid.Root /></DatasetControl.Body>
    </TaskGrid.DatasetControl>
</LabelsProvider>

const DependencyCount = () => {
    const taskRuntime = useTaskRuntime()
    const dependencies = taskRuntime.datasetControl.modules.find('dependencies')
    return <span>{dependencies?.getDependencies().length ?? 0}</span>
}
```

| 1.x | 2.x |
|---|---|
| `services.get('taskDataProvider')`, `useTaskDataProvider()` | `useTaskRuntime().getProvider()` |
| `services.get('datasetControl')`, `useTaskGridDatasetControl()` | `useTaskRuntime()`: `isEditingEnabled()`, `isFlatList()`, `tasks.create`, `tasks.move`, `tasks.delete`; the control itself is `.datasetControl` |
| `services.find('dependenciesModule')` and the like | `taskRuntime.datasetControl.modules.find('dependencies')`; also `'taskChecklist'`, `'customColumns'`, `'lookupMany'`, `'templates'`, `'userQueries'`, `'project'` |
| `services.whenAvailable(key, callback)` | `observe(key, callback)` |
| `onTasksCreated(rawRecords, parentId)`, `onTasksDeleted(result)`, `onTaskMoved(id, targetId, position, result)` | `onTasksCreated(records, parentId)`, `onTasksDeleted(taskIds)`, `onTaskMoved({ movingRecord, targetRecord, position, … })` on `provider.taskEvents`. Created and moved fire **before** the store has saved. To act after the save, override the store's method |
| `onTaskDataUpdated`, `onRecordTreeUpdated`, `onDatasetItemsOpened` | `onTasksUpdated`, `onTreeChanged`, `onEditorClosed` |
| `onRecordSaved` | `provider.addEventListener('onAfterRecordSaved', …)` |
| The `onBefore…` events, `onUserQuery…`, `onTemplateCreated` | None. A `MemoryTable` keeps the edits after an unmount |

Label keys start with `taskGrid.`, and many are renamed: `talxis-frontend-label-keys.md` lists them. That goes for the `resx` of a PCF too. `PcfApp` finds the keys itself, so the loop over `TASK_GRID_LABELS` goes.

## Names

These keep their name and meaning: `IRecordTree`, `ITaskDependency`, `TaskDependencyType`, `IDeleteTasksResult`, `PATH_COLUMN_NAME`, `PREDECESSORS_COLUMN_NAME`, `SUCCESSORS_COLUMN_NAME`.

**These compile as an import but mean something else:**

| Name | In 1.x | In 2.x |
|---|---|---|
| `ITaskGridProps` | The props of the whole control | The props of `TaskGrid.Root` |
| `useTaskGridServices`, `ITaskGridServiceMap` | The service locator | The services of the grid part. Use `useTaskRuntime()` |
| `useDatasetControl` | The task grid's control | The plain `IDatasetControl` |
| `IDependenciesModule`, `ICustomColumnsModule`, `ILookupManyModule` | What the locator returned, with a `provider` | The object you put in `modules`. What you call is `IDependencies`, `ICustomColumns`, `ILookupMany` |
| `ITaskDataProvider` | | `openTaskItems` is `openTasks`, `getStrategy` is `getStore`, `getNativeColumns` is `getFieldMapping`. Create, move and delete through `taskRuntime.tasks` |

| 1.x | 2.x |
|---|---|
| `MemoryTaskGridDescriptor`, `DataverseTaskGridDescriptor`, `ITaskGridDescriptor` | None; `onLoad` returns `ITaskGridLoadResult` |
| `MemoryTaskStrategy`, `IMemoryTaskStrategyParams` | `MemoryTaskStore`, `IMemoryTaskStoreParameters` |
| `DataverseTaskStrategy`, `IDataverseTaskStrategyParams` | `DataverseTaskStore`, `IDataverseTaskStoreParameters` |
| `ISavedQuery`, `ISavedQueryStrategy` | `IDatasetControlView`, `IDatasetControlViewDefinition<ITaskViewData>` |
| `ITaskGridServiceLocator` | `ITaskRuntime` |
| `IEntityRecordReference` | `IDataverseHostRecord` |
| `ITaskCreateParams`, `ITaskMoveParams` | `ITaskCreateParameters`, `ITaskMoveParameters` |
| `IOpenDatasetItemsResult` | `IOpenTasksResult` |
| `ICreateTasksFromTemplateParams` | `ITemplateTasksCreateParameters` |
| `IChecklistItem`, `CHECKLIST_COLUMN_NAME` | `ITaskChecklistItem`, `TASK_CHECKLIST_COLUMN_NAME` |
| `IDependenciesProvider` | `IDependencies`; `refresh` is `reload` |
| `RecordSelector` | `TaskGrid.Templates.RecordSelector`, with `createProvider` for `provider` |
| `ITaskGridLabels` | `TASK_GRID_LABELS` |
| `ITaskGridComponents` | `components` of `TaskGrid.DatasetControl` and of `TaskGrid.Root` |
| `ColDef` | `IGridColDef` |
| `applyColumn` | None; name the column in a view |

Every other `TaskGrid` name of 1.x was internal and has no successor.

## What changes without a type error

| Change | Do |
|---|---|
| A click on a task's name opens it. In 1.x only with `enableNavigation: true` | `enableNavigation={false}` on `TaskGrid.Root` |
| A new task's name opens for typing when the grid has the editing module. 1.x did that only with `enableInlineCreation`; in Dataverse it opened the create form without it. There the task is now created at once, under the name "(No Name)" | To keep a form, open it in an override of `createTask` |
| A move is saved like an edit: `saveTask` gets the task with its rank, and maybe its parent, changed. In 1.x only `onMoveTask` saw it | Where your save reports edits, decide what a move does |
| Deleting a task deletes its subtasks, after a question that gives their number. Over Dataverse 1.x refused, unless `isDeletingTasksWithChildrenEnabled` or `isCascadeDeleteEnabled` was set | Override `canDeleteTask(task)` in the store and return `false` |
| Switching the view asks before it drops a value the server refused, and a view opens with the tasks the user left open in it. 1.x dropped the value and closed them all | Nothing; tell the user |
| `MemoryTaskStore.openTasks` shows an alert; the memory strategy did nothing | Override it; return `null` |
| Edits in memory stay after an unmount, because the `MemoryTable` lives outside. In 1.x they were lost | Create the table in the component to lose them |
| `getValue()` gives a `Date` for a date, not text: a string comparison in a row class or a hook is always `false`. A date-only column without `Behavior: 2` is a day early west of Greenwich | `talxis-frontend-upgrade.md`, "What the typecheck does not see" |
