import dayjs from 'dayjs'
import { createMemoryDependenciesModule, DatasetControl, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/frontend'
import { createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, IGantt, IMemoryMarker, IMemoryNonWorkingDay, TaskGantt } from '@talxis/frontend'
import { DateTimeBehavior, IColumn, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'task', name: '' }]

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'design', subject: 'Design', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Anna Novak', start: day(0), due: day(8), done: 85 },
    { taskid: 'research', subject: 'User research', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, owner: 'Anna Novak', start: day(0), due: day(3), done: 100 },
    { taskid: 'mockups', subject: 'Mock-ups', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, owner: 'Chloé Martin', start: day(4), due: day(8), done: 70 },
    { taskid: 'build', subject: 'Build', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'David Kim', start: day(9), due: day(22), done: 25 },
    { taskid: 'api', subject: 'API', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, owner: 'David Kim', start: day(9), due: day(17), done: 40 },
    { taskid: 'app', subject: 'Mobile app', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, owner: 'Chloé Martin', start: day(11), due: day(22), done: 10 },
    { taskid: 'release', subject: 'Release', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Eva Svobodová', start: day(23), due: day(29), done: 0 },
    { taskid: 'test', subject: 'Beta test', parentid: parent('release'), stackrank: '0|100000:', statecode: 0, owner: 'Eva Svobodová', start: day(23), due: day(27), done: 0 },
    { taskid: 'launch', subject: 'Launch', parentid: parent('release'), stackrank: '0|200000:', statecode: 0, owner: 'Anna Novak', start: day(28), due: day(29), done: 0 },
] })

const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: [
    { id: 'research-mockups', predecessorTaskId: 'research', successorTaskId: 'mockups', type: 'finishToStart' },
    { id: 'mockups-api', predecessorTaskId: 'mockups', successorTaskId: 'api', type: 'finishToStart' },
    { id: 'app-test', predecessorTaskId: 'app', successorTaskId: 'test', type: 'finishToStart' },
    { id: 'test-launch', predecessorTaskId: 'test', successorTaskId: 'launch', type: 'finishToStart' },
] })

const markers = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: [
    { id: 'demo', text: 'Demo day', date: day(17), color: '#8764b8' },
] })

const daysOff = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: [
    { id: 'offsite', date: day(10), description: 'Team offsite' },
] })

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 170 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 80, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', isHidden: true, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadPlan = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const showThePlan = (gantt: IGantt) => {
    gantt.zooming.zoomToRange({ start: dayjs(day(-1)).toDate(), end: dayjs(day(31)).toDate() })
}

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createLinksModule(),
    createMemoryMarkersModule({ markers }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: daysOff }),
]

//on a phone the tree keeps enough room for the task names
const GANTT_SIZE = window.matchMedia('(max-width: 640px)').matches ? 45 : 70

export const PlanTile = () => <TaskGrid.DatasetControl onLoad={loadPlan} modules={taskModules} enableEditing height='480px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={GANTT_SIZE}>
            <TaskGrid.Root defaultExpandedLevel={0} />
            <TaskGantt.Root modules={ganttModules} onReady={showThePlan} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
