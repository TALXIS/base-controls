import React from 'react'
import dayjs from 'dayjs'
import { Stack, Text } from '@fluentui/react'
import {
    createBarDraggingModule, createFilteringModule, createLibraryModule, createLinksModule, createMarkersModule,
    createMemoryDependenciesModule, createMemoryLookupManyModule, createNonWorkingDaysModule, createRowSelectionModule,
    createTaskDraggingModule, createTaskEditingModule, createTaskSelectionModule, createTaskTooltipModule,
    DatasetControl, Form, MemoryTable, MemoryTaskStore, Panel, StackRank, TaskGantt, TaskGrid,
} from '@talxis/frontend'
import type {
    IGantt, IMemoryLookupManyValues, IMemoryTaskStoreParameters, ITaskChanges, ITaskCreateParameters,
    ITaskDependency, ITaskGridLoadResult, ITaskRuntime,
} from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IRawRecord, IRecord } from '@talxis/frontend/data'

const STATUS = { notStarted: 1, inProgress: 2, atRisk: 3, done: 4 }

const STATUS_OPTIONS = [
    { Value: STATUS.notStarted, Label: 'Not started', Color: '#8a8886' },
    { Value: STATUS.inProgress, Label: 'In progress', Color: '#0f6cbd' },
    { Value: STATUS.atRisk, Label: 'At risk', Color: '#c19c00' },
    { Value: STATUS.done, Label: 'Done', Color: '#107c10' },
]

const PEOPLE: { [id: string]: string } = { alba: 'Alba Reyes', finn: 'Finn Walker', maya: 'Maya Novak', omar: 'Omar Haddad' }

const toDay = (date: dayjs.Dayjs) => date.format('YYYY-MM-DD')
//week 0 is the current one and weekday 1 is Monday, so today is always inside the plan
const day = (week: number, weekday: number) => toDay(dayjs().day(weekday).add(week, 'week'))

interface IPlanTask {
    id: string
    parent?: string
    subject: string
    person?: string
    status?: number
    done?: number
    start?: string
    due?: string
}

const PLAN: IPlanTask[] = [
    { id: 'design', subject: 'Design' },
    { id: 'interviews', parent: 'design', subject: 'Interview customers', person: 'alba', status: STATUS.done, done: 100, start: day(-5, 1), due: day(-4, 3) },
    { id: 'screens', parent: 'design', subject: 'Design the screens', person: 'finn', status: STATUS.done, done: 100, start: day(-4, 4), due: day(-2, 2) },
    { id: 'prototype', parent: 'design', subject: 'Test the prototype', person: 'alba', status: STATUS.done, done: 100, start: day(-2, 3), due: day(-1, 3) },
    { id: 'build', subject: 'Build' },
    { id: 'signin', parent: 'build', subject: 'Sign-in and accounts', person: 'maya', status: STATUS.inProgress, done: 60, start: day(-1, 4), due: day(0, 5) },
    { id: 'orders', parent: 'build', subject: 'Orders and invoices' },
    { id: 'history', parent: 'orders', subject: 'Order history', person: 'omar', status: STATUS.inProgress, done: 45, start: day(-1, 4), due: day(1, 2) },
    { id: 'invoices', parent: 'orders', subject: 'Invoice downloads', person: 'omar', status: STATUS.notStarted, done: 0, start: day(1, 3), due: day(2, 2) },
    { id: 'payments', parent: 'build', subject: 'Online payments', person: 'maya', status: STATUS.atRisk, done: 0, start: day(1, 1), due: day(2, 2) },
    { id: 'launch', subject: 'Launch' },
    { id: 'acceptance', parent: 'launch', subject: 'Acceptance test', person: 'finn', status: STATUS.notStarted, done: 0, start: day(2, 3), due: day(3, 2) },
    { id: 'training', parent: 'launch', subject: 'Train the support team', person: 'alba', status: STATUS.notStarted, done: 0, start: day(2, 4), due: day(3, 2) },
    { id: 'golive', parent: 'launch', subject: 'Go live', person: 'maya', status: STATUS.notStarted, done: 0, start: day(3, 3), due: day(3, 3) },
]

//the second task starts when the first one is finished
const LINKS = [
    ['interviews', 'screens'],
    ['screens', 'prototype'],
    ['prototype', 'signin'],
    ['prototype', 'history'],
    ['history', 'invoices'],
    ['signin', 'payments'],
    ['invoices', 'acceptance'],
    ['payments', 'acceptance'],
    ['acceptance', 'golive'],
    ['training', 'golive'],
]

const createTaskRows = (): IRawRecord[] => {
    let stackrank: string | undefined
    return PLAN.map(({ parent, person, ...task }) => {
        stackrank = StackRank.between(stackrank)
        return { ...task, parentid: parent ? [{ id: { guid: parent }, etn: 'task', name: '' }] : null, stackrank, statecode: 0 }
    })
}

//outside the component: the tables keep the edits when the plan loads again
const tasks = new MemoryTable<IRawRecord>({ idKey: 'id', rows: createTaskRows() })

const people = new MemoryTable<IRawRecord>({ idKey: 'personid', rows: Object.entries(PEOPLE).map(([personid, name]) => ({ personid, name })) })

const assignments = new MemoryTable<IMemoryLookupManyValues>({
    idKey: 'taskId',
    rows: PLAN.flatMap(({ id, person }) => person ? [{ taskId: id, values: { assignedto: [{ id: { guid: person }, etn: 'person', name: PEOPLE[person] }] } }] : []),
})

const dependencies = new MemoryTable<ITaskDependency>({
    idKey: 'id',
    rows: LINKS.map(([predecessorTaskId, successorTaskId]): ITaskDependency => ({
        id: `${predecessorTaskId}-${successorTaskId}`, predecessorTaskId, successorTaskId, type: 'finishToStart',
    })),
})

const getSubtasks = (taskId: string) => tasks.getRows(row => row.parentid?.[0]?.id.guid === taskId)

const getCommonStatus = (subtasks: IRawRecord[]) => {
    const statuses = subtasks.map(subtask => Number(subtask.status))
    if (statuses.includes(STATUS.atRisk)) {
        return STATUS.atRisk
    }
    return statuses.every(status => status === statuses[0]) ? statuses[0] : STATUS.inProgress
}

/** Sums the subtasks up into their parents, deepest first, and returns the changed rows. */
const rollUp = (task: IRawRecord): IRawRecord[] => {
    const changedRows = getSubtasks(task.id).flatMap(subtask => rollUp(subtask))
    const subtasks = getSubtasks(task.id)
    if (subtasks.length === 0) {
        return changedRows
    }
    const starts = subtasks.map(subtask => subtask.start).filter(Boolean).sort()
    const dues = subtasks.map(subtask => subtask.due).filter(Boolean).sort()
    const totals = {
        start: starts[0] ?? null,
        due: dues[dues.length - 1] ?? null,
        status: getCommonStatus(subtasks),
        done: Math.round(subtasks.reduce((sum, subtask) => sum + Number(subtask.done ?? 0), 0) / subtasks.length),
    }
    if (Object.entries(totals).every(([name, value]) => task[name] === value)) {
        return changedRows
    }
    tasks.update(task.id, totals)
    return [...changedRows, { id: task.id, ...totals }]
}

const rollUpPlan = () => tasks.getRows(row => !row.parentid?.length).flatMap(task => rollUp(task))

rollUpPlan()

interface IOpenedTask { task: IRecord; onClose: () => void }

class PlanStore extends MemoryTaskStore {
    private _onOpen: (opened: IOpenedTask) => void

    constructor(parameters: IMemoryTaskStoreParameters, onOpen: (opened: IOpenedTask) => void) {
        super(parameters)
        this._onOpen = onOpen
    }

    //the chart draws a bar only for a task with dates
    async createTask(parameters: ITaskCreateParameters) {
        const start = dayjs(parameters.parentRecord?.getValue('start') ?? undefined)
        const defaults = { status: STATUS.notStarted, done: 0, start: toDay(start), due: toDay(start.add(4, 'day')) }
        return super.createTask({ ...parameters, data: { ...defaults, ...parameters.data } })
    }

    async synchronize(): Promise<ITaskChanges> {
        return { updatedRecords: rollUpPlan() }
    }

    async openTasks([taskId]: string[]) {
        const task = this._parameters.taskRuntime.getProvider().getRecordsMap()[taskId]
        await new Promise<void>(resolve => this._onOpen({ task, onClose: resolve }))
        //a closed form leaves no unsaved values in the tree
        task.clearChanges()
        return null
    }
}

const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 260 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: STATUS_OPTIONS } },
    { name: 'done', displayName: '% done', dataType: DataTypes.WholeNone, visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'start', displayName: 'Start', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: DATE_ONLY },
    { name: 'id', displayName: 'ID', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: DataTypes.LookupSimple, isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: DataTypes.WholeNone, isHidden: true },
]

const VIEW_COLUMNS = [
    { name: 'subject' }, { name: 'assignedto', visualSizeFactor: 160 }, { name: 'status' }, { name: 'done' }, { name: 'start' }, { name: 'due' },
]

const loadPlan = (taskRuntime: ITaskRuntime, onOpen: (opened: IOpenedTask) => void): ITaskGridLoadResult => ({
    store: new PlanStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'id', LogicalName: 'task' }, columns: COLUMNS }, onOpen),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({ columns: VIEW_COLUMNS }),
})

const CONTROL_MODULES = [
    createTaskDraggingModule(),
    createMemoryDependenciesModule({ dependencies }),
    createMemoryLookupManyModule({
        sources: { person: {
            records: people,
            metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] },
            columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true }],
        } },
        columns: { assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } } },
        values: assignments,
        //a person has no page to open
        components: { cell: { onRenderPill: props => <TaskGrid.LookupMany.Ui.Pill {...props} onOpen={undefined} /> } },
    }),
]

const GRID_MODULES = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' }), createFilteringModule()]

const GANTT_MODULES = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskSelectionModule(),
    createTaskTooltipModule({ statusColumnName: 'status' }),
    createLinksModule(),
    createMarkersModule(),
    createNonWorkingDaysModule(),
]

const colorBarsByStatus = (gantt: IGantt) => {
    gantt.tasks.hooks.task.add((task, { record }) => {
        task.color = STATUS_OPTIONS.find(option => option.Value === Number(record.getValue('status')))?.Color
    })
}

const TASK_FIELDS = ['subject', 'status', 'done', 'start', 'due']
//the rest comes from the subtasks
const PARENT_FIELDS = ['subject']

const TaskForm = (props: { task: IRecord; onSaved: () => void }) => {
    const fields = getSubtasks(props.task.getRecordId()).length > 0 ? PARENT_FIELDS : TASK_FIELDS
    return <Form.Root
        onLoad={async () => ({ record: props.task })}
        onAfterSave={result => { if (result.success) props.onSaved() }}>
        <Form.Ribbon />
        <Form.Notifications />
        <Form.Section cellLabelPosition='Top'>
            {fields.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
        </Form.Section>
    </Form.Root>
}

const TaskPanel = (props: { opened?: IOpenedTask; onDismiss: () => void }) => {
    const { opened } = props
    const close = () => {
        opened?.onClose()
        props.onDismiss()
    }
    return <Panel isOpen={!!opened} headerText={opened?.task.getFormattedValue('subject') ?? ''} onDismiss={close}>
        {opened && <TaskForm task={opened.task} onSaved={close} />}
    </Panel>
}

const GridExample = () => {
    const [opened, setOpened] = React.useState<IOpenedTask>()

    return <>
        <Stack tokens={{ childrenGap: 8 }}>
            <Text variant='xLarge'>Customer portal launch</Text>
            <TaskGrid.DatasetControl
                onLoad={taskRuntime => loadPlan(taskRuntime, setOpened)}
                modules={CONTROL_MODULES}
                enableCreation
                enableEditing
                enableDeletion
                defaultCreatePosition='last'
                height='700px'>
                <DatasetControl.Header>
                    <DatasetControl.Header.Start>
                        <TaskGantt.ZoomSlider />
                    </DatasetControl.Header.Start>
                    <DatasetControl.Header.End>
                        <TaskGrid.DatasetControl.Ribbon />
                        <TaskGrid.DatasetControl.Settings />
                        <DatasetControl.QuickFind />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Notifications />
                <DatasetControl.Body>
                    <TaskGantt.Split stateKey='split' defaultGanttSize={50}>
                        <TaskGrid.Root stateKey='grid' defaultExpandedLevel={1} modules={GRID_MODULES} />
                        <TaskGantt.Root stateKey='gantt' modules={GANTT_MODULES} onSetup={colorBarsByStatus} />
                    </TaskGantt.Split>
                </DatasetControl.Body>
            </TaskGrid.DatasetControl>
        </Stack>
        <TaskPanel opened={opened} onDismiss={() => setOpened(undefined)} />
    </>
}
