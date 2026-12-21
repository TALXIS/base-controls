# TaskGrid

- One `<TaskGrid descriptor={…} />` with a descriptor (`MemoryTaskGridDescriptor`, `DataverseTaskGridDescriptor`, or your own `ITaskGridDescriptor`) → a namespace: `<TaskGrid.DatasetControl onLoad={…}>` holds the task runtime (`ITaskRuntime`), `<TaskGrid.Root />` in its `DatasetControl.Body` draws the tree. Header parts (ribbon, quick find, view switcher, Edit columns, settings) are children you place, not `gridParameters` flags.
- Descriptor + task strategy (`onInitialize`, `onCreateTaskStrategy`, `ITaskDataProviderStrategy`) → `onLoad(taskRuntime)` returns `ITaskGridLoadResult { store, fieldMapping, rootTaskId?, getViews?, getView? }`. The store is `MemoryTaskStore` (over a `MemoryTable` kept outside the component), `DataverseTaskStore`, or your own `ITaskStore`. `systemQueries: ISavedQuery[]` → `getViews()` + `getView(viewId, provider)`.
- Feature modules built by `modules: { onGetXModule: ({ services }) => createXModule({ strategy, services }) }` → module objects in the `modules` prop of `TaskGrid.DatasetControl`; each takes `createStore: taskRuntime => I…Store` or comes ready-made as `createMemoryX…` / `createDataverseX…` / `createTalxisX…`. User queries are a DatasetControl module; the grid customizer is gone (hooks on `TaskGrid.Root`'s `onSetup`).
- The service locator (`ITaskGridServiceLocator`, `services.get('taskDataProvider')`, `useTaskGridServices()`) → the runtime: `useTaskRuntime()`, `taskRuntime.getProvider()`, `taskRuntime.datasetControl.modules.get('dependencies')`. In 2.x `useTaskGridServices` / `ITaskGridServiceMap` are the grid's own service registry, not the locator. The Gantt (`@talxis/base-controls/gantt` on the intermediate branch) is in the root.

## Renames

### Control, descriptors, task stores

| 1.x | 2.x | Do |
|---|---|---|
| `TaskGrid` | `TaskGrid` namespace (`TaskGrid.DatasetControl`, `TaskGrid.Root`), `@talxis/base-controls` | Recipe 1 |
| `MemoryTaskGridDescriptor` | `MemoryTaskStore` + `MemoryTable`, `@talxis/base-controls` | removed: Recipe 1 |
| `DataverseTaskGridDescriptor` | `DataverseTaskStore` (+ `createDataverseProjectModule`), `@talxis/base-controls` | removed: Recipe 2 |
| `IMemoryEntitySource` | — | removed: task data → `IMemoryTaskStoreParameters` (`tasks: MemoryTable<IRawRecord>`, `metadata`, `columns`); lookup-many sources → `IMemoryLookupManySource` (`records` is a `MemoryTable`) |
| `ITaskGridServiceLocator` | `ITaskRuntime`, `@talxis/base-controls` | Recipe 8; `whenAvailable(key, cb)` → `observe` |
| `ISavedQuery` | `IDatasetControlView` + `IDatasetControlViewDefinition<ITaskViewData>`, `@talxis/base-controls` | Recipe 1: `getViews`/`getView`; `isFlatListEnabled` → `data: { isFlatList }`, `sorting`/`filtering`/`quickFindColumns` → set on `provider` in `getView` |
| `IFieldMapping` | `IFieldMapping`, `@talxis/base-controls` | same keys; adds optional `startDate`, `endDate`, `duration`, `percentComplete`; `stateCode` may be left out of `ITaskGridLoadResult.fieldMapping` (default `'statecode'`) |
| `ITaskDataProvider` | `ITaskDataProvider`, `@talxis/base-controls` | changed: `getNativeColumns` → `getFieldMapping`, `getStrategy` → `getStore`, `openTaskItems` → `openTasks`, `isFlatListEnabled` → `taskRuntime.isFlatList()`, `createTask`/`moveTask` sync (return `IRecord \| null`), `fetchRawRecords` removed; prefer `taskRuntime.tasks.create/move/delete` |
| `IMemoryModules` | — | removed: `modules` prop, Recipe 3 |
| `IMemoryTaskGridDescriptorInitializeResult` | `ITaskGridLoadResult`, `@talxis/base-controls` | Recipe 1 |
| `ITaskGridFactoryParams` | — | removed: stores and module stores receive `taskRuntime` |
| `ITaskGridDescriptor` | `ITaskGridLoadResult` (what `onLoad` returns), `@talxis/base-controls` | your descriptor class becomes an `onLoad` function: Recipe 1 |
| `ITaskGridServiceMap` | — | removed: use `ITaskRuntime` (2.x `ITaskGridServiceMap` is the grid's services + `taskExpansion`, a different thing) |
| `IDataverseTaskGridDescriptorParams` | `IDataverseTaskStoreParameters` + `ITaskGridLoadResult`, `@talxis/base-controls` | Recipe 2 |
| `IRecordTree` | `IRecordTree`, `@talxis/base-controls` | same |
| `ISavedQueryStrategy` | `ITaskGridViewsLoadResult` (`getViews`, `getView`, `setDefaultView?`), `@talxis/base-controls` | return them from `onLoad` |
| `ITaskGridParameters` | props and modules | see the flags table under Recipe 1 |
| `DataverseTaskActions` | — | removed: extend `DataverseTaskStore`, override the method, call `super` |
| `DataverseTaskStrategy` | `DataverseTaskStore`, `@talxis/base-controls` | Recipe 2 |
| `IDataverseModules` | — | removed: Recipe 4 |
| `IDataverseStrategyContext` | — | removed: entity name comes from the FetchXML; project → `taskRuntime.datasetControl.modules.find('project')`; host → `hostRecord` |
| `IDataverseTaskGridDescriptorInitializeResult` | `IDataverseTaskStoreParameters` + `ITaskGridLoadResult`, `@talxis/base-controls` | Recipe 2 |
| `IDataverseTaskStrategyParams` | `IDataverseTaskStoreParameters`, `@talxis/base-controls` | Recipe 2; per-operation hooks → subclass, Recipe 7 |
| `IMemoryStrategyContext`, `IMemoryTaskStrategyContext` | — | removed: `onLoad` receives `taskRuntime` |
| `IMemoryTaskStrategyParams` | `IMemoryTaskStoreParameters`, `@talxis/base-controls` | Recipe 7 |
| `IRecordStructure` | `IRecordStructure`, `@talxis/base-controls` | `getAncestors`, `getSiblings` removed: `getAncestorIds(id)`, `getChildren(getParent(id)?.getRecordId())` |
| `IRecordTreeView` | `IRecordTreeView`, `@talxis/base-controls` | `getPosition`, `isFlat` removed (`taskRuntime.isFlatList()`); `getPath(id)` added |
| `ISavedQueryDataProvider` | `datasetControl.viewSwitcher` / `taskRuntime.getView()` | removed |
| `ITaskCreateParams` | `ITaskCreateParameters` (`{ parentRecord?, stackRank, data?, taskId? }`), `@talxis/base-controls` | rename; siblings gone, the rank is computed for you |
| `ITaskMoveParams` | `ITaskMoveParameters` (`{ movingRecord, targetRecord, position, parentRecord?, stackRank }`), `@talxis/base-controls` | rename; a move is saved through `saveTask` |
| `ITaskSiblingContext` | — | removed: `getRecordTree().structure.getNeighbours(id)` / `getChildren(parentId)` |
| `MemoryTaskActions` | — | removed: extend `MemoryTaskStore`, call `super` (Recipe 7) |
| `MemoryTaskStrategy` | `MemoryTaskStore`, `@talxis/base-controls` | Recipe 7 |
| `useTaskDataProvider` | `useTaskRuntime().getProvider()`, `@talxis/base-controls` | rename |
| `useTaskGridDatasetControl` | `useTaskRuntime()` (flags, `tasks`, `datasetControl`), `@talxis/base-controls` | rename |
| `IDeleteTasksResult` | `IDeleteTasksResult`, `@talxis/base-controls` | same |
| `IOpenDatasetItemsResult` | `IOpenTasksResult`, `@talxis/base-controls` | rename; no `updatedRecords`: changed rows come back through `store.synchronize()` |
| `ITaskDataProviderStrategy` | `ITaskStore`, `@talxis/base-controls` | `onInitialize` → `load`, `onRecordSave` → `saveTask`, `onCreateTask` → `createTask` (returns `{ record }`), `onDeleteTasks` → `deleteTasks({ taskIds, tree })`, `onOpenDatasetItems` → `openTasks(taskIds)` + `openRelatedRecord(reference, columnName)`, `onGetRawRecords` → `synchronize?()`, `onGetRootTaskId` → `rootTaskId` in `ITaskGridLoadResult`, `onMoveTask` → none (saved by `saveTask`), `onIsRecordActive` → none (`stateCode == 0`) |
| `useDatasetControl` | `useDatasetControl()` (`IDatasetControl`) or `useTaskRuntime()`, `@talxis/base-controls` | same name, returns the plain control |
| `IDeletedUserQueriesResult` | — | removed: a user queries store deletes through `createManageProvider()` |
| `IEntityRecordReference` | `IDataverseHostRecord` (`{ entityName, id?, data? }`), `@talxis/base-controls` | as `hostRecord`; a project → `createDataverseProjectModule({ entityName, id })` |
| `PATH_COLUMN_NAME` | `PATH_COLUMN_NAME`, `@talxis/base-controls` | same (`'path__virtual'`) |
| `TASK_GRID_LABELS` | `TASK_GRID_LABELS`, `@talxis/base-controls` | now an `ILabelSet`, keys prefixed `'taskGrid.…'`: Recipe 8 |
| `ITaskGridLabels` | — | removed: labels are `Labels` keyed `'taskGrid.…'`; Recipe 8 |
| Unused: `TaskDataProvider`, `RecordTree`, `IFailedRecord` | same names, `@talxis/base-controls` | same; the runtime builds the provider and tree, never construct them |
| Unused: `ITaskDataProviderParameters` | `ITaskDataProviderParameters`, `@talxis/base-controls` | changed: `{ store, fieldMapping, rootTaskId?, hoursPerDay?, … }`; you pass these through `ITaskGridLoadResult` |
| Unused: `ITaskDataProviderEventListener` | `ITaskDataProviderEvents`, `@talxis/base-controls` | `onAfterTasksCreated` → `onTasksCreated(records: IRecord[], parentId?)`, `onAfterTasksDeleted` → `onTasksDeleted(taskIds)`, `onAfterTaskMoved` → `onTaskMoved(ITaskMoveParameters)`, `onTaskDataUpdated` → `onTasksUpdated(records)`, `onRecordTreeUpdated` → `onTreeChanged()`, `onAfterDatasetItemsOpened` → `onEditorClosed(taskIds)`; `onBefore…` removed; `onError` → `taskRuntime.executor.events` `onExecuteFailed` |
| Unused: `IMemoryTaskInitializeResult` | `ITaskLoadResult`, `@talxis/base-controls` | rename |
| Unused: `IDataverseTaskInitializeResult` | `IDataverseTaskStoreParameters`, `@talxis/base-controls` | `fetchXml`, `editFormId`/`bulkEditFormId` → `form: { editId, bulkEditId }`, `rootTaskId` → load result; `createFormId`, `isCascadeDeleteEnabled`, `isDeletingTasksWithChildrenEnabled` removed (Recipe 2) |
| Unused: `DataverseFormOperation`, `IFormParameters` | `DataverseTaskFormOperation` (`'edit' \| 'bulkEdit' \| 'open'`), `IDataverseTaskFormNavigation`, `@talxis/base-controls` | rename; hook → `form.getParameters(operation, defaults)` |
| Unused: `IMemoryTaskActivityParams`, `IMemoryTaskAvailableColumnsParams`, `IMemoryTaskAvailableRelatedColumnsParams`, `IMemoryTaskCreateParams`, `IMemoryTaskDeleteParams`, `IMemoryTaskMoveParams`, `IMemoryTaskOpenParams`, `IMemoryTaskSaveParams`, `IDataverseTaskActivityParams`, `IDataverseTaskAvailableColumnsParams`, `IDataverseTaskAvailableRelatedColumnsParams`, `IDataverseTaskCreateParams`, `IDataverseTaskDeleteParams`, `IDataverseTaskMoveParams`, `IDataverseTaskOpenParams`, `IDataverseTaskSaveParams`, `IDataverseNewTaskDefaultsParams`, `IDataverseTaskEntity` | — | removed: override the store method, Recipe 7 |
| Unused: `IMemoryTaskGridDescriptorParams`, `IDataverseTaskStrategyContext`, `IDataverseUserQueriesParams`, `IDataverseCustomColumnsParams`, `IDataverseLookupManyParams`, `IDataverseLookupManyParameters`, `IMemoryLookupManyParameters`, `RecordInput` | — | removed with the descriptors: Recipes 1–4 |
| Unused: `IDataverseFieldMapping` | `IFieldMapping`, `@talxis/base-controls` | `projectId` → `createDataverseProjectModule` fills the project lookup |
| Unused: `LookupManyHandler`, `ILookupManyHandler`, `ILookupManyHandlerParameters`, `ICustomIntersection` | `IDataverseLookupManyColumn` (`navigationPropertyName`, `customIntersection`), `@talxis/base-controls` | removed: Recipe 4 |
| Unused: `SavedQueryDataProvider`, `ISavedQueryDataProviderParameters`, `ISavedQueryMetadata`, `SavedQueryHook` | — | removed: views come from `getViews`/`getView` |
| Unused: `TaskGridDatasetControl`, `TaskGridDatasetControlFactory`, `ITaskGridDatasetControl`, `ITaskGridDatasetControlEvents`, `ITaskGridDatasetControlParameters`, `ITaskGridState`, `ServiceLocator`, `ServicesContext`, `useServices`, `useTaskGridDescriptor`, `INativeColumns` | `ITaskRuntime` / `IDatasetControl<ITaskViewData>`, `@talxis/base-controls` | removed: `useTaskRuntime()`; `getFieldMapping()` + `PATH_COLUMN_NAME` |
| Unused: `useTaskGridServices` | `useTaskRuntime`, `@talxis/base-controls` | the 2.x `useTaskGridServices` is the grid's service registry (`taskExpansion`, `gridApi`…), not the locator |
| Unused: `useLocalizationService`, `useTaskGridLabels` | `useLabels(TASK_GRID_LABELS)`, `@talxis/base-controls` | rename |
| Unused: `RootElementIdContext`, `useRootElementId`, `useTaskGridRootElementId` | — | removed |
| Unused: `AgGridLicenseKeyContext`, `useAgGridLicenseKey` | `createLicenseModule({ key })` in `TaskGrid.Root` `modules`, `@talxis/base-controls` | removed |
| Unused: `ITaskGridComponents`, `TaskGridComponents`, `TaskGridComponentsContext`, `useTaskGridComponents`, `ITaskGridCellProps` | `components` of `TaskGrid.DatasetControl` (DatasetControl slots) and `TaskGrid.Root` (grid slots) | removed: cells through grid hooks/slots (`task-grid.md`, `grid.md`) |
| Unused: `ITaskGridProps` | `ITaskGridProps`, `@talxis/base-controls` | same name, now the props of `TaskGrid.Root` (grid body); the old props split between `TaskGrid.DatasetControl` and `TaskGrid.Root` |
| Unused: `ITaskGridModules` | — | removed: `modules: IDatasetControlModule[]` |

### Modules

| 1.x | 2.x | Do |
|---|---|---|
| `createDependenciesModule` | `createDependenciesModule`, `@talxis/base-controls` | changed: `{ strategy, services }` → `{ createStore: taskRuntime => IDependenciesStore }`; or `createMemoryDependenciesModule` / `createDataverseDependenciesModule` / `createTalxisDependenciesModule`; goes in `TaskGrid.DatasetControl` `modules` (Recipe 3) |
| `ITaskDependency` | `ITaskDependency`, `@talxis/base-controls` | same |
| `MemoryUserQueryStrategy` | `createLocalStorageUserQueriesModule`, `@talxis/base-controls` | removed: no in-memory user views; Recipe 5 |
| `createChecklistModule` | `createTaskChecklistModule`, `@talxis/base-controls` | rename; `{ strategy, services }` → `{ createStore }` (Recipe 7) |
| `createUserQueryModule` | `createUserQueriesModule`, `@talxis/base-controls` | rename; DatasetControl module, Recipe 5 |
| `IChecklistItem` | `ITaskChecklistItem` (rows of the memory module: `IMemoryTaskChecklistItem`, + `taskId`), `@talxis/base-controls` | rename; 2.x `IChecklist…` names belong to the standalone `Checklist` control |
| `MemoryChecklistStrategy` | `createMemoryTaskChecklistModule({ items })`, `@talxis/base-controls` | Recipe 3; `Record<taskId, item[]>` → `MemoryTable` of rows with `taskId` |
| `MemoryLookupManyDataProviderFactory` | `createMemoryLookupManyModule({ sources, values, columns })`, `@talxis/base-controls` | Recipe 3 |
| `MemoryTaskDependencyStrategy` | `createMemoryDependenciesModule({ dependencies })`, `@talxis/base-controls` | Recipe 3 |
| `MemoryTemplateDataProvider` | `createMemoryTemplatesModule({ tasks, templates })`, `@talxis/base-controls` | Recipe 3 |
| `createGridCustomizerModule` | — | removed: `TaskGrid.Root` `onSetup` hooks, Recipe 6 |
| `createLookupManyModule` | `createLookupManyModule`, `@talxis/base-controls` | changed: `{ createDataProvider, services }` → `{ columns, createStore: taskRuntime => ILookupManyStore }`; store `loadValues`, `saveValue`, `createOptionsProvider` |
| `createTemplateModule` | `createTemplatesModule`, `@talxis/base-controls` | rename; `{ provider }` → `{ createStore: taskRuntime => ITemplatesStore }` |
| `IGridCustomizerStrategy` | — | removed: Recipe 6 |
| `DataverseTaskDependencyStrategy` | `createDataverseDependenciesModule({ entityName, predecessorAttribute, successorAttribute, typeAttribute, dependencyTypeCodes })`, `@talxis/base-controls` | `primaryIdAttribute` and `services` dropped |
| `IMemoryTemplateSource` | `MemoryTable<IMemoryTemplate>`, `@talxis/base-controls` | `{ records, children: { [templateId]: nodes } }` → rows `{ id, name, data?, children? }` |
| `TalxisChecklistStrategy` | `createTalxisTaskChecklistModule()`, `@talxis/base-controls` | Recipe 4 (same `talxis_checklistjson`) |
| `TalxisCustomColumnsStrategy` | `createTalxisCustomColumnsModule({ entityName, recordId?, navigationPropertyName?, definitionEntityName? })`, `@talxis/base-controls` | Recipe 4 |
| `TalxisUserQueryStrategy` | `createTalxisUserQueriesModule({ entityName, recordId?, ownerId? })`, `@talxis/base-controls` | Recipe 5 |
| `createCustomColumnsModule` | `createCustomColumnsModule`, `@talxis/base-controls` | changed: `{ strategy, services, enableCustomColumnCreation/Editing/Deletion }` → `{ createStore, enableCreation, enableEditing, enableDeletion }` |
| `IGridCustomizer` | `IGrid` (from `TaskGrid.Root` `onSetup`), `@talxis/base-controls` | Recipe 6: `getGridApi` → `grid.services.observe('gridApi', …)`, `getTaskDataProvider` → `grid.provider`, `getDatasetControl` → `ITaskRuntime`, `registerExpressionDecorator` → `provider` `onRecordLoaded` + `record.expressions` |
| `CHECKLIST_COLUMN_NAME` | `TASK_CHECKLIST_COLUMN_NAME`, `@talxis/base-controls` | rename (same `'checklist__virtual'`) |
| `DataverseLookupManyDataProviderFactory` | `createDataverseLookupManyModule({ columns, hostRecord? })`, `@talxis/base-controls` | Recipe 4 |
| `IChecklistModule` | `ITaskChecklistModule` (module) / `ITaskChecklist` (runtime object), `@talxis/base-controls` | rename |
| `IChecklistStrategy` | `ITaskChecklistStore`, `@talxis/base-controls` | Recipe 7 |
| `ICreateTasksFromTemplateParams` | `ITemplateTasksCreateParameters` (`{ templateId, parentRecord?, stackRank, taskId? }`), `@talxis/base-controls` | rename |
| `ICustomColumnsModule` | `ICustomColumnsModule` (the module) / `ICustomColumns` (runtime object), `@talxis/base-controls` | same name, now the module definition; `provider` → `datasetControl.modules.get('customColumns')` |
| `ICustomColumnsStrategy` | `ICustomColumnsStore`, `@talxis/base-controls` | Recipe 7 |
| `IDependenciesModule` | `IDependenciesModule` (the module) / `IDependencies` (runtime object), `@talxis/base-controls` | same name, now the module definition |
| `IDependenciesProvider` | `IDependencies`, `@talxis/base-controls` | `refresh` → `reload`; `getDependencyById`, `hasDependencies` removed; events → `onDependenciesChanged(taskIds)` |
| `IGridCustomizerModule` | — | removed: Recipe 6 |
| `ILookupManyModule` | `ILookupManyModule` (the module) / `ILookupMany` (runtime object), `@talxis/base-controls` | same name, now the module definition |
| `ITemplateDataProvider` | `ITemplates` (runtime object) + `ITemplatesStore`, `@talxis/base-controls` | `createTasksFromTemplate(templateId, parentId?)`, `createTemplateFromTask(task)`; `templateEvents` removed |
| `ITemplateModule` | `ITemplatesModule` / `ITemplates`, `@talxis/base-controls` | rename |
| `IUserQueryModule` | `IUserQueriesModule` / `UserQueries` (runtime object), `@talxis/base-controls` | rename |
| `IUserQueryStrategy` | `IUserQueriesStore`, `@talxis/base-controls` | Recipe 7 |
| `PREDECESSORS_COLUMN_NAME`, `SUCCESSORS_COLUMN_NAME` | same, `@talxis/base-controls` | same values |
| `TalxisTaskDependencyStrategy` | `createTalxisDependenciesModule()`, `@talxis/base-controls` | Recipe 4 |
| `TemplateDataProviderBase` | — | removed: `ITemplatesStore.createTemplatesProvider()` returns any `IDataProvider` |
| `applyColumn` | — | removed: list the column in `getView`'s `columns` (`{ name } & Partial<IColumn>`) |
| `RecordSelector` | `TaskGrid.Templates.RecordSelector`, `@talxis/base-controls` | `provider` → `createProvider: () => IDataProvider`; `onRenderRecord` → `components.list.onRenderRecord` |
| `ColDef` | `IGridColDef`, `@talxis/base-controls` (or AG Grid's `ColDef<IRecord>`) | rename |
| Unused: `ChecklistProvider`, `IChecklistProvider`, `IChecklistProviderEvents`, `IChecklistProviderParameters` | `ITaskChecklist`, `ITaskChecklistParameters`, `@talxis/base-controls` | removed |
| Unused: `ChecklistCellRenderer`, `IChecklistCellRendererProps`, `ChecklistComponents`, `IChecklistComponents` | `ITaskChecklistComponents` (`progress` slots), `@talxis/base-controls` | removed: pass `components` to the module factory |
| Unused: `IChecklistModuleOptions`, `IMemoryChecklistStrategyParams`, `ITalxisChecklistStrategyParams` | `ITaskChecklistParameters`, `IMemoryTaskChecklistModuleParameters`, `ITalxisTaskChecklistModuleParameters`, `@talxis/base-controls` | rename |
| Unused: `DependenciesProvider`, `IDependenciesProviderEvents`, `IDependenciesProviderParameters`, `IDependenciesModuleOptions` | `IDependencies`, `IDependenciesEvents`, `IDependenciesParameters`, `@talxis/base-controls` | rename |
| Unused: `ITaskDependencyStrategy`, `IMemoryTaskDependencyStrategyParams`, `IDataverseTaskDependencyStrategyParams`, `ITalxisTaskDependencyStrategyParams` | `IDependenciesStore`, `IMemoryDependenciesModuleParameters`, `IDataverseDependenciesModuleParameters`, `ITalxisDependenciesModuleParameters`, `@talxis/base-controls` | rename; a store also needs `createDependency`/`updateDependency`/`deleteDependency` |
| Unused: `DependenciesCellRenderer`, `IDependenciesCellRendererProps`, `DependenciesComponents` | `IDependenciesComponents` (`count` slots), `@talxis/base-controls` | removed |
| Unused: `IDependenciesComponents` | `IDependenciesComponents`, `@talxis/base-controls` | changed: `onRenderCell` → `{ count?: { onRender, onRenderIcon, onRenderArrow, onRenderCount } }` |
| Unused: `TaskDependencyType` | `TaskDependencyType`, `@talxis/base-controls` | same |
| Unused: `TaskDependencyDirection`, `refreshDependenciesOnTaskDeletion` | — | removed: the module reloads itself |
| Unused: `CustomColumnsDataProvider`, `ICustomColumnsDataProvider`, `ICustomColumnsDataProviderEvents`, `ICustomColumnsDataProviderParameters`, `ICustomColumnsModuleOptions` | `ICustomColumns`, `ICustomColumnsParameters`, `@talxis/base-controls` | removed |
| Unused: `CustomColumnsComponents`, `ICustomColumnsComponents` | — | removed: the commands sit in `DatasetControl.EditColumns` |
| Unused: `ITalxisCustomColumnsStrategy`, `ITalxisCustomColumnsStrategyParameters` | `TalxisCustomColumnsStore`, `ITalxisCustomColumnsModuleParameters`, `@talxis/base-controls` | rename |
| Unused: `ATTRIBUTE_DEFINITION_ENTITY_NAME`, `ATTRIBUTE_VALUE_ENTITY_NAME` | — | removed: `definitionEntityName` parameter |
| Unused: `LookupManyModuleComponents`, `ILookupManyModuleComponents`, `ILookupManyModuleOptions`, `IMemoryLookupManyFactoryParams`, `ILookupManyDataProviderParameters` | `ILookupManyComponents` (`cell`, `editor`, `editorPopup`, `filter`), `ILookupManyParameters`, `IMemoryLookupManyModuleParameters`, `ILookupManyOptionsParameters`, `@talxis/base-controls` | rename |
| Unused: `DataverseTemplateDataProvider` | — | removed: no Dataverse templates store; implement `ITemplatesStore` |
| Unused: `TemplateComponents`, `ITemplateComponents`, `ITemplateSelectorProps`, `ITemplateModuleOptions`, `ITemplateDataProviderEvents`, `ITemplateDataProviderParams`, `TemplateDataProviderConstructor`, `IMemoryTemplateDataProviderParams`, `IMemoryTaskTemplateNode`, `IRecordSelectorProps` | `ITemplatesComponents` (`selector`, `list`), `ITemplatesParameters`, `IMemoryTemplatesModuleParameters`, `IMemoryTemplateTask`, `React.ComponentProps<typeof TaskGrid.Templates.RecordSelector>`, `@talxis/base-controls` | removed or renamed as listed |
| Unused: `UserQueryDataProvider`, `IUserQueryDataProvider`, `IUserQueryDataProviderEvents`, `IUserQueryDataProviderParameters`, `ICreateUserQueryParams` | `UserQueries` (`datasetControl.modules.get('userQueries')`), `@talxis/base-controls` | removed |
| Unused: `IUserQueryModuleOptions`, `IMemoryUserQueryStrategyParams`, `ITalxisUserQueryStrategyParameters` | `IUserQueriesModuleParameters`, `ILocalStorageUserQueriesModuleParameters`, `ITalxisUserQueriesModuleParameters`, `@talxis/base-controls` | `enableQueryManager` → `enableManageViews`, `enableSaveAsNewQuery` → `enableSaveAsNewView`, `enableSaveQueryChanges` → `enableSaveChanges` |
| Unused: `UserQueryComponents`, `IUserQueryComponents`, `IUserQueryDialogProps` | `IUserQueriesComponents`, `@talxis/base-controls` | removed: `DatasetControl.UserQueries` slots (`dataset-control.md`) |
| Unused: `GridCustomizer`, `IGridCustomizerModuleOptions`, `IGridCustomizerParameters`, `RowClassRules` | `grid.rows.addRowClass(className, rule)` | removed: Recipe 6 |
| Unused: `GridApi` | `grid.services` `'gridApi'` (AG Grid's `GridApi<IRecord>`) | removed |
| Unused: `ADD_TASK_COLUMN_NAME` | `TASK_COMMANDS_COLUMN_KEY`, `@talxis/base-controls` | rename (`'taskCommands__virtual'`) |

### Intermediate branch (`@talxis/base-controls/gantt`, TaskRuntime) names

`ITaskRuntime`, `ITaskViewData`, `ITaskGridLoadResult`, `IDataverseHostRecord`, `DataverseTaskStore`, `IDataverseTaskStoreParameters`, `IDataverseTaskFormParameters`, `ITaskCreateParameters`, `ITaskCreateResult`, `ITasksCreateResult`, `ITaskChanges`, `ITaskLoadResult`, `ITemplate`, `ITemplatesStore`, `ITemplateTasksCreateParameters`, `TEMPLATES_LABELS`, `TASK_GRID_PRIORITY`, `ITaskGridGridModule`, `createTaskDraggingModule`, `createTaskEditingModule`, `createTemplatesModule`, `createProjectModule`, `IProjectModule`, `IProjectStore`, `IProjectData`, `createTalxisCustomColumnsModule`, `createTalxisDependenciesModule`, `createTalxisTaskChecklistModule`, `createDataverseLookupManyModule`, `IDataverseLookupManyColumn` and every `/gantt` name (`TaskGantt`, `IGantt`, `IGanttModule`, `GanttTaskHook`, `GanttTaskClassHook`, `IMarker`, `IMarkersModule`, `useTaskTooltip`, `create{Library,BarDragging,TaskDrawing,TaskSelection,TaskTooltip,Links,Markers,NonWorkingDays}Module`): same name, import from `@talxis/base-controls`. Others:

| Intermediate | 2.x | Do |
|---|---|---|
| `TaskDatasetControl` (`.Ribbon`, `.Settings`, `.PageSizeSwitcher`) | `TaskGrid.DatasetControl` (same parts) | rename; `.PageSizeSwitcher` shows the task count as plain text, without page sizes |
| `TaskTooltip.Callout/.Header/.FieldList/.Progress/.DateRange` | `TaskGantt.TaskTooltip.*` | rename; `TaskTooltip.Body`/`.Footer` → `TaskGantt.TaskTooltip.Ui.Body`/`.Footer` |
| `declare module '@talxis/base-controls/gantt'` | `declare module '@talxis/base-controls'` | augment `IGanttModuleMap` there |
| `ITaskGridView` (`{ id, name, resolve(provider) }`) | `IDatasetControlView` + `getView(viewId, provider)` | move `resolve` into `getView` |
| `ITaskStrategyDeps` | — | removed: stores get `taskRuntime` |
| `ICreateTaskParameters`, `IMoveTaskParameters` | `ITaskCreateParameters`, `ITaskMoveParameters` | rename |
| `RecordSelector`, `TemplatesUiRecordListComponents` | `TaskGrid.Templates.RecordSelector`, `TaskGrid.Templates.Ui.RecordSelector.List.Record` | rename; the leaf is a component: `onRenderRecord: props => <TaskGrid.Templates.Ui.RecordSelector.List.Record {...props} />` |
| `IExtensions`, `GanttExtension` | `modules` props, `TaskGantt.Root` + Gantt modules | Recipe 1, `gantt.md` |
| `IProjectStrategy`, `ProjectDataProvider` | `IProjectStore`, `createProjectModule({ createStore })` | rename |
| `LookupManyCellRenderer` | drawn by the lookup-many module (`TaskGrid.LookupMany.Cell`) | remove the column wiring |
| `DataverseGridCustomizerStrategy` | — | Recipe 6 |

## Recipe 1: `MemoryTaskGridDescriptor` → `TaskGrid.DatasetControl`

```tsx
//1.x
const descriptor = new MemoryTaskGridDescriptor({ height: '600px', onInitialize: async () => ({
    records: TASKS, metadata: TASK_METADATA,
    fieldMapping: { subject: 'subject', parentId: 'parentid', stackRank: 'stackrank', stateCode: 'statecode' },
    systemQueries: [{ id: 'all', name: 'All Tasks', columns: COLUMNS, quickFindColumns: ['subject'] }],
    gridParameters: { enableTaskCreation: true, enableTaskEditing: true, enableTaskDeletion: true, enableRowDragging: true, enableQuickFind: true, enableViewSwitcher: true, enableEditColumns: true, enableShowHierarchyToggle: true, enableSorting: true, agGridLicenseKey: KEY },
}) })
<TaskGrid descriptor={descriptor} />

//2.x
const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASKS })
const onLoad = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: COLUMNS }),
    fieldMapping: { subject: 'subject', parentId: 'parentid', stackRank: 'stackrank', stateCode: 'statecode' },
    getViews: async () => [{ id: 'all', name: 'All Tasks' }],
    getView: async (viewId, provider) => { provider.setQuickFindColumns(['subject']); return { columns: COLUMNS.filter(c => !c.isHidden), data: { isFlatList: false } } },
})
const controlModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule(), createSortingModule(), createLicenseModule({ key: KEY })]
<TaskGrid.DatasetControl onLoad={onLoad} modules={controlModules} enableCreation enableEditing enableDeletion height='600px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
        <DatasetControl.Header.End><TaskGrid.DatasetControl.Ribbon /><DatasetControl.QuickFind /><DatasetControl.EditColumns /><TaskGrid.DatasetControl.Settings enableShowHierarchy enableHideInactiveTasks /></DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body><TaskGrid.Root modules={gridModules} /></DatasetControl.Body>
</TaskGrid.DatasetControl>
```

Watch: `onLoad` runs on every mount (view switch, Edit columns save); keep the `MemoryTable` and the module arrays at module scope or in `useMemo`, never inside `onLoad`. Render under `App` / `PcfApp`.

| `ITaskGridParameters` / descriptor | 2.x |
|---|---|
| `enableTaskCreation`, `enableTaskDeletion` | `enableCreation`, `enableDeletion` on `TaskGrid.DatasetControl` |
| `enableTaskEditing` | `enableEditing` on `TaskGrid.DatasetControl` + `createTaskEditingModule()` in `TaskGrid.Root` `modules` |
| `enableInlineCreation` | the **+** column comes with `enableCreation` |
| `enableRowDragging` | `createTaskDraggingModule()` in `TaskGrid.DatasetControl` `modules` (needs `enableEditing`) |
| `enableQuickFind`, `enableViewSwitcher`, `enableEditColumns` | `<DatasetControl.QuickFind />`, `<DatasetControl.ViewSwitcher />`, `<DatasetControl.EditColumns />` |
| `enableShowHierarchyToggle`, `enableHideInactiveTasksToggle` | `<TaskGrid.DatasetControl.Settings enableShowHierarchy enableHideInactiveTasks />` |
| `enableEditColumnsScopeSelector` | none: Edit columns shows it when the store's `getAvailableRelatedColumns()` returns any |
| `enableSorting`, `enableFiltering` | `createSortingModule()`, `createFilteringModule()` in `TaskGrid.Root` `modules` |
| `enableNavigation`, `rowHeight` | `TaskGrid.Root` props `enableNavigation` (default `true`), `rowHeight` |
| `agGridLicenseKey` | `createLicenseModule({ key })` in `TaskGrid.Root` `modules` |
| `height` (descriptor) | `height` prop of `TaskGrid.DatasetControl` |
| `onGetControlId` | none; `stateKey` prop keys the saved state |

## Recipe 2: `DataverseTaskGridDescriptor` → `DataverseTaskStore`

```ts
//1.x
new DataverseTaskGridDescriptor({ height: '600px', onInitialize: async () => ({
    baseFetchXml: FETCH_XML, //{{ project.id }}, {{ currentRecord.id }}
    fieldMapping: { subject: 'talxis_name', parentId: 'talxis_parentprojecttaskid', stackRank: 'talxis_stackrankstring', projectId: 'talxis_projectid' },
    systemQueries: [allTasksView], projectRecord: { entityName: 'talxis_project', id: projectId }, sourceRecord: { entityName, id }, userId,
    onCreateTaskStrategy: ({ services, fetchXml, projectRecord, sourceRecord }) => new DataverseTaskStrategy({ services,
        onInitialize: async () => ({ fetchXml, projectRecord, sourceRecord, editFormId, rootTaskId }) }),
}) })

//2.x
const controlModules = [createDataverseProjectModule({ entityName: 'talxis_project', id: projectId })]
const onLoad = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new DataverseTaskStore({ taskRuntime, fetchXml: FETCH_XML, hostRecord: { entityName, id }, form: { editId: editFormId } }),
    fieldMapping: { subject: 'talxis_name', parentId: 'talxis_parentprojecttaskid', stackRank: 'talxis_stackrankstring', stateCode: 'statecode' },
    rootTaskId,
})
<TaskGrid.DatasetControl onLoad={onLoad} modules={controlModules} enableCreation enableEditing enableDeletion>…</TaskGrid.DatasetControl>
```

Watch: `{{ currentRecord.* }}` → `{{ hostRecord.* }}` in the FetchXML; `fieldMapping.projectId` is gone (the project module fills the project lookup); `systemQueries` → `getViews`/`getView` (Recipe 1); `userId` → `ownerId` of the user queries module (Recipe 5). `createFormId` has no 2.x equivalent: tasks are created through the Web API; `isCascadeDeleteEnabled`/`isDeletingTasksWithChildrenEnabled` are gone: delete always takes the subtree, refuse single tasks with `canDeleteTask(task)` in a `DataverseTaskStore` subclass.

## Recipe 3: memory module builders → memory module factories

```ts
//1.x, inside onInitialize's result
modules: {
    onGetDependenciesModule: ({ services }) => createDependenciesModule({ strategy: new MemoryTaskDependencyStrategy({ dependencies, services }), services }),
    onGetChecklistModule: ({ services }) => createChecklistModule({ strategy: new MemoryChecklistStrategy({ items: checklist, services }), services }),
    onGetTemplatesModule: ({ services }) => createTemplateModule({ provider: new MemoryTemplateDataProvider({ templates, services }) }),
    onGetLookupManyModule: ({ services }) => createLookupManyModule({ services,
        createDataProvider: ({ column, services }) => MemoryLookupManyDataProviderFactory.create({ source: lookupSources[column.name], services }) }),
}

//2.x, module scope, passed as <TaskGrid.DatasetControl modules={controlModules}>
const controlModules = [
    createMemoryDependenciesModule({ dependencies: new MemoryTable({ idKey: 'id', rows: DEPENDENCIES }) }),
    createMemoryTaskChecklistModule({ items: new MemoryTable({ idKey: 'id', rows: CHECKLIST }) }), //rows { id, taskId, name, isCompleted }
    createMemoryTemplatesModule({ tasks, templates: new MemoryTable({ idKey: 'id', rows: TEMPLATES }) }), //rows { id, name, data?, children? }
    createMemoryLookupManyModule({ sources: { person: PEOPLE }, values: new MemoryTable({ idKey: 'taskId', rows: VALUES }),
        columns: { assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } } } }),
]
```

Watch: lookup-many values move out of the task rows into `values` (`{ taskId, values: { [column]: references[] } }`), `sources` are keyed by entity name, and the columns are declared in `columns` instead of `metadata.LookupMany`. A module column (`TASK_CHECKLIST_COLUMN_NAME`, `PREDECESSORS_COLUMN_NAME`…) shows only when a view lists it.

## Recipe 4: Dataverse / TALXIS module builders → factories

```ts
//1.x
modules: {
    onGetDependenciesModule: ({ services }) => createDependenciesModule({ strategy: new TalxisTaskDependencyStrategy({ services }), services }),
    onGetChecklistModule: ({ services }) => createChecklistModule({ strategy: new TalxisChecklistStrategy({ services }), services }),
    onGetCustomColumnsModule: ({ services, entityName, recordId }) => createCustomColumnsModule({ services, enableCustomColumnCreation: true,
        strategy: new TalxisCustomColumnsStrategy({ entityName, recordId, services }) }),
    onGetLookupManyModule: ({ services, projectRecord, sourceRecord }) => createLookupManyModule({ services,
        createDataProvider: parameters => DataverseLookupManyDataProviderFactory.create({ ...parameters, projectRecord, sourceRecord }) }),
}

//2.x
const controlModules = [
    createTalxisDependenciesModule(),
    createTalxisTaskChecklistModule(),
    createTalxisCustomColumnsModule({ entityName: 'talxis_projecttask', recordId: projectId, enableCreation: true, enableEditing: true, enableDeletion: true }),
    createDataverseLookupManyModule({ hostRecord: { entityName, id }, columns: {
        assignees: { displayName: 'Assignees', entityName: 'systemuser', navigationPropertyName: 'talxis_projecttask_systemuser', fetchXml: USERS_FETCH_XML, appearance: { type: 'people' } },
    } }),
]
```

Watch: a lookup-many column is no longer configured by the view column's `LookupMany` binding: declare each one in `columns` with its N:N `navigationPropertyName` and options FetchXML (Liquid over `task`, `project`, `hostRecord`; `currentRecord` → `hostRecord`). Other dependency schemas: `createDataverseDependenciesModule({ entityName, predecessorAttribute, successorAttribute, typeAttribute, dependencyTypeCodes })`.

## Recipe 5: user queries

```ts
//1.x
onGetUserQueriesModule: ({ services }) => createUserQueryModule({ services, strategy: new MemoryUserQueryStrategy({ userQueries, services }),
    enableQueryManager: true, enableSaveAsNewQuery: true, enableSaveQueryChanges: true }),
//or strategy: new TalxisUserQueryStrategy({ entityName, recordId, ownerId: userId, services })

//2.x, in TaskGrid.DatasetControl modules
createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: 'tasks.views', enableManageViews: true, enableSaveAsNewView: true, enableSaveChanges: true })
createTalxisUserQueriesModule<ITaskViewData>({ entityName: 'talxis_projecttask', recordId: projectId, ownerId: userId, enableManageViews: true })
//header
<DatasetControl.ViewSwitcher><DatasetControl.UserQueries.Root /></DatasetControl.ViewSwitcher>
```

Watch: no in-memory store (local storage, or your own `IUserQueriesStore` via `createUserQueriesModule({ createStore })`). Existing `talxis_userquery` rows keep their columns, sorting, filtering and quick-find columns; their 1.x `isFlatListEnabled` flag is not read (2.x key `isFlatList`).

## Recipe 6: grid customizer → `TaskGrid.Root` `onSetup`

```ts
//1.x
onGetGridCustomizerModule: () => createGridCustomizerModule({ strategy: {
    onGetColumnDefinitions: colDefs => colDefs.map(colDef => colDef.colId === 'due' ? { ...colDef, width: 160 } : colDef),
    onGetRowClassRules: rules => ({ ...rules, late: params => new Date(params.data!.getValue('due')) < new Date() }),
} }),

//2.x
const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        const due = colDefs.find(colDef => colDef.colId === 'due')
        if (due) due.width = 160
    })
    grid.rows.addRowClass('late', ({ record }) => new Date(record.getValue('due')) < new Date())
    //IGridCustomizer.registerExpressionDecorator → record expressions
    ;(grid.provider as ITaskDataProvider).addEventListener('onRecordLoaded', record => record.expressions.setFormattedValueExpression('duration', () => '…'))
}
<TaskGrid.Root onSetup={onSetup} />
```

Watch: the definitions hook mutates in place and returns nothing; keep it at the default priority so the tree's own column setup runs first. The raw AG Grid API: `grid.services.observe('gridApi', api => …)`. A mapped `duration` column is formatted by `hoursPerDay` already.

## Recipe 7: your own strategies → stores

```ts
//1.x
class ApiChecklistStrategy implements IChecklistStrategy {
    async onGetChecklistItems({ taskIds }: { taskIds: string[] }) { return api.getChecklist(taskIds) } //Record<taskId, IChecklistItem[]>
}
createChecklistModule({ strategy: new ApiChecklistStrategy(), services })
new MemoryTaskStrategy({ services, onInitialize, onGetNewTaskDefaults: () => ({ statuscode: 1 }), onOpenDatasetItems: async () => null })

//2.x
class ApiChecklistStore implements ITaskChecklistStore {
    async loadItems(taskIds: string[]) { return new Map(Object.entries(await api.getChecklist(taskIds))) }
}
createTaskChecklistModule({ createStore: () => new ApiChecklistStore() })
class DemoTaskStore extends MemoryTaskStore {
    async createTask(parameters: ITaskCreateParameters) { return super.createTask({ ...parameters, data: { statuscode: 1, ...parameters.data } }) }
    async openTasks(taskIds: string[]): Promise<IOpenTasksResult | null> { return null }
}
```

Watch: `ITaskDependencyStrategy.onGetDependencies` → `IDependenciesStore.loadDependencies`, and the store must also implement `createDependency`, `updateDependency`, `deleteDependency` (dependencies are editable with `enableEditing`). `ICustomColumnsStrategy` → `ICustomColumnsStore` (`onRefresh`/`onGetColumns` → `loadColumns`, new `loadValues(taskIds)`, `saveValue(record, column, value)`). `IUserQueryStrategy` → `IUserQueriesStore` (`getViews`, `getView`, `createView`, `updateView`, `createManageProvider`). `onIsRecordActive` has no replacement: active means the `stateCode` column `== 0`.

## Recipe 8: service locator, events, labels → runtime

```tsx
//1.x
<TaskGrid descriptor={descriptor} labels={{ new: 'Nový' }} onError={(error, message) => console.warn(message, error)}
    onReady={services => services.get('taskDataProvider').taskEvents.addEventListener('onAfterTasksCreated', (records, parentId) => …)} />
const services = useTaskGridServices(); services.find('dependenciesModule')?.provider.getDependencies()

//2.x
const onSetup = (control: IDatasetControl<ITaskViewData>) => control.modules.observe('taskRuntime', (taskRuntime: ITaskRuntime) => {
    const removeError = taskRuntime.executor.events.addEventListener('onExecuteFailed', (error, title) => console.warn(title, error))
    const stop = taskRuntime.services.observe('provider', provider => provider.taskEvents.addEventListener('onTasksCreated', (records, parentId) => …))
    return () => { removeError(); stop() }
})
<LabelsProvider labels={{ 'taskGrid.new': 'Nový' }}><TaskGrid.DatasetControl onLoad={onLoad} onSetup={onSetup}>…</TaskGrid.DatasetControl></LabelsProvider>
const taskRuntime = useTaskRuntime(); taskRuntime.datasetControl.modules.find('dependencies')?.getDependencies()
```

Watch: label keys are prefixed and renamed (`'taskGrid.…'`, module sets such as `DEPENDENCIES_LABELS`); resx keys must be renamed too (`localization.md`, "Resx"); in a PCF, `PcfApp` reads every key itself, so drop the `Object.keys(TASK_GRID_LABELS)` loop. `services.get('x')` → `taskRuntime.getProvider()`, `.datasetControl`, `.pcfContext`, `.getFieldMapping()`, `.getLabels(TASK_GRID_LABELS)`; `services.find('<x>Module')` → `datasetControl.modules.find('<name>')`. `onBeforeDestroy` is not needed: a `MemoryTable` keeps the edits.
