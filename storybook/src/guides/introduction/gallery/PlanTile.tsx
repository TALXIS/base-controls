import dayjs from 'dayjs'
import { createMemoryDependenciesModule, DatasetControl, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createLinksModule, TaskGantt } from '@talxis/base-controls/controls/task-grid/gantt'
import type { IColumn, IRawRecord } from '@talxis/client-libraries'

const day = (offset: number) => dayjs().startOf('week').add(offset, 'day').format('YYYY-MM-DD')

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: [
    { taskid: 'design', subject: 'Design', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(-3), due: day(4), done: 80 },
    { taskid: 'build', subject: 'Build', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(5), due: day(16), done: 20 },
    { taskid: 'test', subject: 'Test', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(14), due: day(21), done: 0 },
    { taskid: 'launch', subject: 'Launch', parentid: null, stackrank: '0|400000:', statecode: 0, start: day(22), due: day(24), done: 0 },
] })

const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: [
    { id: 'design-build', predecessorTaskId: 'design', successorTaskId: 'build', type: 'finishToStart' },
    { id: 'test-launch', predecessorTaskId: 'test', successorTaskId: 'launch', type: 'finishToStart' },
] })

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 120 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', isHidden: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', isHidden: true },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', isHidden: true },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

const loadPlan = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: { PrimaryIdAttribute: 'taskid', LogicalName: 'task' }, columns: COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createLinksModule()]

export const PlanTile = () => <TaskDatasetControl onLoad={loadPlan} modules={taskModules} enableEditing height='100%'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={68}>
            <TaskGrid />
            <TaskGantt modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
