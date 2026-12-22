# Task stores

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers where a `TaskGrid` keeps its tasks: in memory, in Dataverse or behind your own API, the stores of its modules, and writing a task module.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

A task store loads the tasks of a `TaskGrid` and saves what the user does to them. Read this file when a plan leaves the mock data behind, when a save can be refused, or when you add a module of your own. The plan itself, the field mapping and the built-in modules are in `talxis-frontend-task-grid.md`; providers for ordinary lists are in `talxis-frontend-data.md`.

## Pick a store

| Tasks are | Use |
|---|---|
| Mock data, a prototype | `MemoryTaskStore` over a `MemoryTable` |
| In Dataverse, in a control inside a Power Apps form or page, where `window.Xrm` exists | `DataverseTaskStore` |
| Behind an API, or the generated services of a code app | Your own `ITaskStore`, below |

`onLoad` returns a new store on every mount. What must outlive a view switch (tables, caches, the API client) stays outside it.

## Save to your own API

```tsx
import ReactDOM from 'react-dom'
import { App, createRowSelectionModule, createTaskDraggingModule, createTaskEditingModule, DatasetControl, StackRank, TaskGrid } from '@talxis/frontend'
import type { IDeleteTasksResult, IFailedRecord, IOpenTasksResult, ITaskChanges, ITaskCreateParameters, ITaskCreateResult, ITaskDeleteParameters, ITaskLoadResult, ITaskStore } from '@talxis/frontend'
import { DateTimeBehavior, isDate, toServerDate } from '@talxis/frontend/data'
import type { IColumn, IRawRecord, IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'

interface IApiTask { id: string; title: string; parentId: string | null; rank: string; isClosed: boolean; start: string | null; due: string | null }

//stands in for your API client
const table = new Map<string, IApiTask>()
const api = {
    getTasks: async (): Promise<IApiTask[]> => [...table.values()],
    getTasksChangedSince: async (_since: string): Promise<IApiTask[]> => [],
    createTask: async (task: IApiTask): Promise<IApiTask> => { table.set(task.id, task); return task },
    updateTask: async (id: string, changes: Partial<IApiTask>): Promise<void> => {
        if (changes.due && changes.due > '2026-12-31') {
            throw new Error('The project ends on 31 December 2026.')
        }
        table.set(id, { ...table.get(id)!, ...changes })
    },
    deleteTask: async (id: string): Promise<void> => { table.delete(id) },
}
let rank: string | undefined
for (const [index, title] of ['Sign the lease', 'Order desks', 'Move in'].entries()) {
    rank = StackRank.between(rank)
    table.set(`t${index}`, { id: `t${index}`, title, parentId: null, rank, isClosed: false, start: '2026-01-05', due: '2026-01-16' })
}

//a bare date is read as it is written only with this behaviour
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }
const COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: DATE_ONLY },
    { name: 'id', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parent', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'rank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'state', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const toRow = (task: IApiTask): IRawRecord => ({
    id: task.id, title: task.title, start: task.start, due: task.due, rank: task.rank, state: task.isClosed ? 1 : 0,
    parent: task.parentId ? [{ id: { guid: task.parentId }, etn: 'apitask', name: '' }] : null,
})
const toDay = (value: unknown) => isDate(value) ? toServerDate(value, { behavior: DateTimeBehavior.DateOnly, dateOnly: true }) : value as string ?? null
const toChanges = (task: IRecord, fields: string[]): Partial<IApiTask> => {
    const all: { [field: string]: Partial<IApiTask> } = {
        title: { title: task.getValue('title') }, start: { start: toDay(task.getValue('start')) }, due: { due: toDay(task.getValue('due')) },
        rank: { rank: task.getValue('rank') }, parent: { parentId: task.getValue('parent')?.[0]?.id.guid ?? null },
    }
    return Object.assign({}, ...fields.map(field => all[field]))
}

class ApiTaskStore implements ITaskStore {
    private _readOn = new Date().toISOString()

    async load(): Promise<ITaskLoadResult> {
        this._readOn = new Date().toISOString()
        return { rawData: (await api.getTasks()).map(toRow), metadata: { PrimaryIdAttribute: 'id', LogicalName: 'apitask' }, columns: COLUMNS }
    }
    async getAvailableColumns() { return COLUMNS }
    async getAvailableRelatedColumns() { return [] }

    async createTask(parameters: ITaskCreateParameters): Promise<ITaskCreateResult> {
        const { data = {}, taskId, parentRecord, stackRank } = parameters
        //the row is already shown under taskId, so the server has to keep that id
        const task = await api.createTask({ id: taskId!, title: data.title, parentId: parentRecord?.getRecordId() ?? null, rank: stackRank, isClosed: false, start: toDay(data.start), due: toDay(data.due) })
        return { record: toRow(task) }
    }

    async saveTask(task: IRecord): Promise<IRecordSaveOperationResult> {
        const recordId = task.getRecordId()
        const fields = task.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        try {
            await api.updateTask(recordId, toChanges(task, fields))
            return { recordId, success: true, fields }
        }
        catch (error) {
            //a refused move goes back to where it was
            if (fields.includes('rank')) {
                task.clearChanges()
            }
            return { recordId, success: false, fields, errors: [{ message: (error as Error).message, fieldName: fields[0] }] }
        }
    }

    async deleteTasks(parameters: ITaskDeleteParameters): Promise<IDeleteTasksResult> {
        const deletedTaskIds: string[] = []
        const errors: IFailedRecord[] = []
        for (const id of parameters.taskIds) {
            try {
                await api.deleteTask(id)
                deletedTaskIds.push(id)
            }
            catch (error) {
                errors.push({ id, error })
            }
        }
        return errors.length === 0 ? { success: true, deletedTaskIds } : { success: false, deletedTaskIds, errors }
    }

    async synchronize(): Promise<ITaskChanges> {
        const since = this._readOn
        this._readOn = new Date().toISOString()
        return { updatedRecords: (await api.getTasksChangedSince(since)).map(toRow) }
    }

    async openTasks(): Promise<IOpenTasksResult | null> { return null }
    async openRelatedRecord() { }
}

const controlModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

const Plan = () => <TaskGrid.DatasetControl modules={controlModules} enableCreation enableEditing enableDeletion height='480px'
    onLoad={() => ({ store: new ApiTaskStore(), fieldMapping: { parentId: 'parent', subject: 'title', stackRank: 'rank', stateCode: 'state', startDate: 'start', endDate: 'due' } })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End><TaskGrid.DatasetControl.Ribbon /></DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>

ReactDOM.render(<App><Plan /></App>, document.getElementById('root'))
```

| Method of `ITaskStore` | Called | Returns |
|---|---|---|
| `load(provider)` | Once a mount | `{ rawData, metadata, columns }` with **every** task. `metadata` needs `PrimaryIdAttribute` |
| `getAvailableColumns(options?)` | On load, and by Edit columns | Every column a view may name |
| `getAvailableRelatedColumns()` | By Edit columns | `[]` when there are none |
| `createTask({ taskId, parentRecord?, stackRank, data? })` | For each new task | `{ record }`: the whole row under the id `taskId` |
| `saveTask(task)` | After each cell edit, move and bar drag | `{ recordId, success: true, fields }`, or the refusal below |
| `deleteTasks({ taskIds, tree })` | Once per level of the tree, deepest first | The ids that went, and an error for each that did not. `null`: the user cancelled |
| `canDeleteTask?(task)` | Before the question | `false` keeps the task and its parents. Synchronous |
| `openTasks(taskIds)` | Edit, a click on the name, a double click on a bar | `null` when nothing changed, else `{ success: true }`: the rows are then read again |
| `openRelatedRecord(reference, columnName)` | A click on a lookup | |
| `synchronize?()` | After every save, create and delete of a task or a dependency, and after `openTasks` | `{ updatedRecords }`: whole or partial rows with their id |

- `data` holds what the task starts with: the name, a template's values, and `Date` objects and minutes when it was drawn in the chart.
- `task.getValue(column)` gives a `Date` for dates, and `JSON.stringify` turns that into the day before for users east of Greenwich: write it with `toServerDate`, as above. For a lookup it gives `[{ id: { guid }, etn, name }]` or `null`.
- Do not read a lookup from `task.toRawData()`: a parent set by a move is there as `_parent_value`, not as `parent`, unless the row held an array before.
- **Date-only columns need `metadata: { Behavior: DateTimeBehavior.DateOnly }`** when your rows hold bare dates such as `'2026-01-05'`. Without it they are read as midnight UTC, which shows the day before for users west of Greenwich, and `toRawData()` writes a UTC time instead of a day.

### When the server makes its own ids

The grid never swaps the id of a row it shows: a `record` with another id leaves the row as it was, and its next save goes to an id the server does not know. Let the client send the id. If the API cannot take one, leave `enableCreation` off and add tasks from a button of your own, after the server has answered:

```tsx
const AddTask = () => {
    const provider = useTaskRuntime().getProvider()
    const addTask = async () => {
        await provider.createTasksWith(undefined, async ({ stackRank }) => ({ records: [toRow(await api.addTask({ title: 'New task', rank: stackRank }))] }), { position: 'last' })
    }
    return <CommandBarButton text='New task' iconProps={{ iconName: 'Add' }} onClick={addTask} />
}
```

## When the server refuses

| What failed | Do this in the store | The user sees |
|---|---|---|
| An edit | Return `success: false` with `errors: [{ message, fieldName }]`, or throw | An error icon in the row's checkbox cell, or in a narrow first column when rows cannot be selected. A click on it opens "Your changes were not saved" with "Due: *your message*". The refused value stays in the cell, and the next edit of the task sends it again |
| A move by drag or `tasks.move` | The same, and call `task.clearChanges()` first | A dialog "The task could not be moved." with your message. Without `clearChanges()` the row stays in the new place, unsaved |
| A create | Throw | The new row goes away; a dialog "The task could not be created." with your message. Return `null` to drop the row without a message |
| A delete | List it in `errors` | A dialog "Some tasks were not deleted." with "*name*: *message*" for each. Its parents stay too |
| Opening a task | Throw | A dialog "The tasks could not be opened." |
| Loading | Throw | The control's error with your message and a retry (`talxis-frontend-dataset-control.md`) |
| `synchronize` after a save | | Nothing: the failure is swallowed |

- `fieldName` is the column's name; the message shows after the column's title. Leave it out for a message about the whole task.
- To take a refused edit back instead of leaving it for the user to correct, call `task.clearChanges()` before you return the failure.
- Do not throw from `deleteTasks` when some tasks are already gone: the grid then keeps showing tasks of deeper levels it has deleted. Collect the errors, as above.
- A refused value is an unsaved change, so switching the view asks before it is lost.

## Show what the server changed

A server that moves successors, rolls dates up into parents or fills columns returns those rows from `synchronize`. The rows are merged by id. Edits the user has not saved win.

It only updates tasks that are already shown. Added and removed tasks need a fresh load: `taskRuntime.datasetControl.reload()`, which Refresh in the ribbon also runs. `provider.refresh()` does not ask the store again.

To pick up what other people change, call `taskRuntime.getProvider().synchronize()` on a timer.

A memory version, to try such rules before the server has them:

```ts
import { MemoryTaskStore } from '@talxis/frontend'
import type { ITaskChanges } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'

/** Parents show the average progress of their subtasks. */
class RollUpTaskStore extends MemoryTaskStore {
    async synchronize(): Promise<ITaskChanges> {
        const { tasks } = this._parameters
        const rows = tasks.getRows()
        const changedIds: string[] = []
        const getDone = (task: IRawRecord): number => {
            const children = rows.filter(row => row.parentid?.[0]?.id.guid === task.taskid)
            if (children.length === 0) {
                return Number(task.done ?? 0)
            }
            const done = Math.round(children.reduce((sum, child) => sum + getDone(child), 0) / children.length)
            if (done !== task.done) {
                tasks.update(task.taskid, { done })
                changedIds.push(task.taskid)
            }
            return done
        }
        for (const topTask of rows.filter(row => !row.parentid?.length)) {
            getDone(topTask)
        }
        return { updatedRecords: tasks.getRows(row => changedIds.includes(row.taskid)) }
    }
}
```

An edit in such a parent would be undone at once, so lock its cells: `<TaskGrid.Root onSetup={lockParents} />`.

```ts
const lockParents = (grid: IGrid) => grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { record, columnName }) => {
    const { structure } = (record.getDataProvider() as ITaskDataProvider).getRecordTree()
    if (columnName === 'done' && structure.getChildren(record.getRecordId()).length > 0) {
        result.isLocked = true
    }
}))
```

## Keep tasks in memory

`new MemoryTaskStore({ taskRuntime, tasks, metadata, columns })` reads and writes a `MemoryTable`. A save never fails. Extend the class to refuse a save, to fill in a new task or to open a form: `createTask` and `saveTask` may call `super`. Its parameters are in `this._parameters`.

`new MemoryTable({ idKey, rows })` copies its rows, so they must be plain data (no functions, no Dayjs): `getRow(id)`, `getRows(predicate?)`, `insert(rows)` (replaces rows with the same id), `update(id, values)` (merges; does nothing for an unknown id), `delete(ids)`.

### Open a task in your own form

`openTasks` of the memory store only shows an alert. Return a promise that ends when your form closes; until then the grid is covered:

```tsx
import { Form, MemoryTaskStore, Panel } from '@talxis/frontend'
import type { IMemoryTaskStoreParameters } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'

interface IOpenedTask { task: IRecord; onClose: () => void }

export class FormTaskStore extends MemoryTaskStore {
    private _onOpen: (opened: IOpenedTask) => void

    constructor(parameters: IMemoryTaskStoreParameters, onOpen: (opened: IOpenedTask) => void) {
        super(parameters)
        this._onOpen = onOpen
    }

    async openTasks([taskId]: string[]) {
        const task = this._parameters.taskRuntime.getProvider().getRecordsMap()[taskId]
        await new Promise<void>(resolve => this._onOpen({ task, onClose: resolve }))
        //a closed form leaves no unsaved values in the grid
        task.clearChanges()
        return null
    }
}

export const TaskPanel = (props: { opened?: IOpenedTask; onDismiss: () => void }) => {
    const { opened } = props
    const close = () => {
        opened?.onClose()
        props.onDismiss()
    }
    return <Panel isOpen={!!opened} headerText={opened?.task.getFormattedValue('subject') ?? ''} onDismiss={close}>
        {opened && <Form.Root onLoad={async () => ({ record: opened.task })}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Task'>
                <Form.Field name='subject'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='due'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>}
    </Panel>
}
```

Keep `const [opened, setOpened] = React.useState<IOpenedTask>()` beside the plan, create the store with `new FormTaskStore({ … }, setOpened)`, and draw `<TaskPanel opened={opened} onDismiss={() => setOpened(undefined)} />`. The form edits the task's own record, so it saves through `saveTask` like a cell does. Every column of the form has to be in the view, hidden if need be.

## Keep tasks in Dataverse

```tsx
import { createDataverseProjectModule, createTalxisDependenciesModule, DataverseTaskStore } from '@talxis/frontend'
import type { ITaskGridLoadResult, ITaskRuntime } from '@talxis/frontend'

const FETCH_XML = `<fetch><entity name="talxis_projecttask">
    <filter><condition attribute="talxis_projectid" operator="eq" value="{{ project.id }}" /></filter>
</entity></fetch>`

const PLAN_COLUMNS = [{ name: 'talxis_name', visualSizeFactor: 280 }, { name: 'talxis_estimatedstartdate' }, { name: 'talxis_estimatedenddate' }, { name: 'talxis_percentcomplete' }]

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new DataverseTaskStore({ taskRuntime, fetchXml: FETCH_XML }),
    fieldMapping: {
        parentId: 'talxis_parentprojecttaskid', subject: 'talxis_name', stackRank: 'talxis_stackrankstring',
        startDate: 'talxis_estimatedstartdate', endDate: 'talxis_estimatedenddate', percentComplete: 'talxis_percentcomplete',
    },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({ columns: PLAN_COLUMNS }),
})

const createControlModules = (projectId: string) => [
    createDataverseProjectModule({ entityName: 'talxis_project', id: projectId }),
    createTalxisDependenciesModule(),
]
```

- `fetchXml` picks the tasks; the columns come from the view. It is a Liquid template over `project` (`id`, `name` and the `columns` of the project module) and `hostRecord`.
- New tasks get their lookup to the project. When the task table has several lookups to the project's table, the FetchXML has to filter by one of them with `eq`, else loading fails and names them.
- `hostRecord: { entityName, id, data? }` is the record the control sits on. New tasks get the lookup to it when the FetchXML filters the task table with `eq` on `{{ hostRecord.id }}`.
- A table of your own works too: it needs a text column for the rank and a lookup to itself for the parent.
- `synchronize` reads the tasks whose `modifiedon` is newer than the last read, so a plugin's changes show after each save.
- One task opens in a side dialog, several in bulk edit. `form: { editId, bulkEditId }` picks the forms; `form.getParameters(operation, defaults)` changes how they open. The form gets `data.isEditingEnabled`.
- The class's protected methods can be overridden.

## Keep module data in your backend

Each module of the task grid has a factory per backend, and one that takes a store of yours: `createStore: taskRuntime => store`.

| Module | Dataverse | TALXIS tables |
|---|---|---|
| Lookup many | `createDataverseLookupManyModule({ columns, hostRecord? })` | |
| Custom columns | | `createTalxisCustomColumnsModule({ entityName, definitionEntityName?, recordId?, navigationPropertyName?, enableCreation?, enableEditing?, enableDeletion? })` |
| Checklist | | `createTalxisTaskChecklistModule()`: the JSON in `talxis_checklistjson` |
| Dependencies | `createDataverseDependenciesModule({ entityName, predecessorAttribute, successorAttribute, typeAttribute, dependencyTypeCodes })` | `createTalxisDependenciesModule()` |
| Project | `createDataverseProjectModule({ entityName, id, startDateColumn?, endDateColumn?, columns? })` | the same |

A Dataverse lookup-many column is `{ displayName, entityName, appearance?, navigationPropertyName, fetchXml, select?, customIntersection? }`. `navigationPropertyName` belongs to the N:N relationship; `fetchXml` picks the records offered, a Liquid template over `task`, `project` and `hostRecord`; `select` must name the colour or picture column. With an intersection table of your own, `customIntersection: { navigationPropertyName }` leads from it to the related record.

People from your own API:

```ts
import { createLookupManyModule } from '@talxis/frontend'
import type { ILookupManyStore } from '@talxis/frontend'
import { MemoryDataProvider } from '@talxis/frontend/data'

const people: { personid: string; name: string; imageurl: string }[] = []
const teamApi = {
    getAssignments: async (_taskIds: string[]): Promise<{ taskId: string; personIds: string[] }[]> => [],
    setAssignments: async (_taskId: string, _personIds: string[]): Promise<void> => { },
}

const createPeopleStore = (): ILookupManyStore => ({
    loadValues: async taskIds => {
        const toReference = (person: typeof people[number]) => ({ id: { guid: person.personid }, etn: 'person', name: person.name, data: person })
        const rows = await teamApi.getAssignments(taskIds)
        return new Map(rows.map(row => [row.taskId, { assignedto: people.filter(person => row.personIds.includes(person.personid)).map(toReference) }]))
    },
    //a throw is a refused save with this message
    saveValue: async (taskId, _columnName, value) => teamApi.setAssignments(taskId, value.map(reference => reference.id.guid)),
    createOptionsProvider: () => new MemoryDataProvider({
        dataSource: people,
        metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] },
        columns: [{ name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true }],
    }),
})

const peopleModule = createLookupManyModule({ columns: { assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } } }, createStore: createPeopleStore })
```

| Store | Methods |
|---|---|
| `ILookupManyStore` | `loadValues(taskIds)`: a `Map` of task id to `{ [columnName]: references }`. `saveValue(taskId, columnName, references)`. `createOptionsProvider({ record?, column, settings, taskRuntime })`, `undefined` for a read-only cell |
| `ICustomColumnsStore` | `loadColumns()`: names end with `DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX`, `isVirtual: true`. `loadValues(taskIds)`: a `Map` of task id to values by column name. `saveValue(record, column, value)` returns a save result. `createColumn()`, `updateColumn(name)`, `deleteColumn(name)` return the column's name, or `null` when cancelled |
| `ITaskChecklistStore` | `loadItems(taskIds)`: a `Map` of task id to `{ id, name, isCompleted }[]` |
| `IDependenciesStore` | `loadDependencies(taskIds)`, `createDependency({ predecessorTaskId, successorTaskId, type })` returns it with its `id`, `updateDependency(dependency)`, `deleteDependency(id)` |
| `ITemplatesStore` | `createTemplatesProvider()`: a provider whose metadata has `PrimaryNameAttribute`. `createTasks({ templateId, parentRecord?, stackRank })` returns `{ records }`, subtasks included. `createTemplate?({ name, tree, taskId })`: without it there is no Save as template |
| `IProjectStore` | `loadProject()` returns `{ id, name?, entityName?, startDate?, endDate?, data? }`, dates as Dayjs |

All but `createOptionsProvider` and `createTemplatesProvider` return promises, and each store may have a `destroy()`. When loading fails, the module's cells show the error and the tasks stay usable. A dependency that fails to save shows "The dependency could not be saved."

## Write a task module

A module adds to the task grid from outside: `{ name, priority?, onLoad(datasetControl, { signal }), onDestroy?(instance) }`. `onLoad` runs on every mount, before the tasks load; what it returns is what `modules.get(name)` hands out. This one adds an editable column kept by another service:

```tsx
import type { IDatasetControlModule } from '@talxis/frontend'
import type { IColumn } from '@talxis/frontend/data'

declare module '@talxis/frontend' {
    interface IDatasetControlModuleMap { riskScore: void }
}

const riskApi = {
    getScores: async (_taskIds: string[]): Promise<{ taskId: string; score: number }[]> => [],
    setScore: async (_taskId: string, _score: number): Promise<void> => { },
}

//virtual: the task store never sees it
const RISK_COLUMN: IColumn = { name: 'riskscore', displayName: 'Risk', dataType: 'Whole.None', isVirtual: true, visualSizeFactor: 100 }

export const createRiskScoreModule = (): IDatasetControlModule<'riskScore'> => ({
    name: 'riskScore',
    onLoad: datasetControl => {
        datasetControl.modules.get('taskRuntime').services.observe('provider', provider => {
            const removers = [
                provider.hooks.availableColumns.add((columns, options) => {
                    if (!options?.entityName) {
                        columns.push(RISK_COLUMN)
                    }
                }),
                provider.addColumnHandler({
                    isHandledColumn: columnName => columnName === RISK_COLUMN.name,
                    loadValues: async taskIds => new Map((await riskApi.getScores(taskIds)).map(row => [row.taskId, { riskscore: row.score }])),
                    saveValue: async (record, column, value) => {
                        await riskApi.setScore(record.getRecordId(), Number(value))
                        return { recordId: record.getRecordId(), success: true, fields: [column.name] }
                    },
                }),
            ]
            return () => removers.forEach(remove => remove())
        })
    },
})
```

`observe` calls back when the thing exists and runs the returned cleanup when it goes:

| Reach | With |
|---|---|
| The task provider | `taskRuntime.services.observe('provider', …)` |
| The drawn grid, for its hooks | `datasetControl.controls.observe('grid', grid => …)` |
| The drawn chart | `datasetControl.controls.observe('gantt', gantt => …)` |
| The ribbon | `datasetControl.ribbon.hooks.commands.add(…)` |

More on the provider, each returning its remover: `addRequiredColumn(column)` loads a column hidden whatever the view shows; `addColumnMatcher({ isHandledColumn, isMatchingCondition, isMatchingSearch })` answers filters and quick find for values that are not plain; `addLoadWaiter(({ taskIds }) => promise)` holds the tasks back until your data is there. `updateTaskData(rows)` merges rows into the shown tasks. `taskRuntime.savingChains.hooks.links.add((result, { taskId }) => …)` adds to `result.linkedTaskIds` the tasks that stay locked while `taskId` saves.
