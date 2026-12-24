import {
    BreakpointCompactProvider, createBarDraggingModule, createFilteringModule, createLibraryModule, createLinksModule, createMemoryDependenciesModule, createMemoryLookupManyModule, createMemoryMarkersModule,
    createMemoryNonWorkingDaysModule, createMemoryTaskChecklistModule, createRowSelectionModule, createTaskDraggingModule, createTaskDrawingModule, createTaskEditingModule, createTaskSelectionModule, createTaskTooltipModule,
    DatasetControl, MemoryTable, MemoryTaskStore, TASK_CHECKLIST_COLUMN_NAME, TaskGantt, TaskGrid, useCompact,
} from '@talxis/frontend'
import type { IDatasetControlView, IDatasetControlViewDefinition, ILookupManyColumn, IMemoryLookupManyValues, ITaskGridLoadResult, ITaskRuntime, ITaskViewData } from '@talxis/frontend'
import { OFFICE_COLUMNS, OFFICE_METADATA, OFFICE_TASKS } from './office'
import { ASSIGNMENTS, PEOPLE, PERSON_COLUMNS, PERSON_METADATA } from './people'
import { TAG_COLUMNS, TAG_METADATA, TAGS, TASK_TAGS } from './tags'
import { CHECKLISTS } from './checklists'
import { DEPENDENCIES } from './dependencies'
import { HOLIDAYS, MILESTONES } from './calendar'
import { barColours } from './barColours'

//tables outside the component keep their edits across mounts
const tasks = new MemoryTable({ idKey: 'taskid', rows: OFFICE_TASKS })
const picks = new MemoryTable<IMemoryLookupManyValues>({
    idKey: 'taskId',
    rows: OFFICE_TASKS.map(task => ({ taskId: task.taskid, values: { assignedto: ASSIGNMENTS[task.taskid] ?? [], tags: TASK_TAGS[task.taskid] ?? [] } })),
})
const checklists = new MemoryTable({ idKey: 'id', rows: CHECKLISTS })
const dependencies = new MemoryTable({ idKey: 'id', rows: DEPENDENCIES })
const milestones = new MemoryTable({ idKey: 'id', rows: MILESTONES })
const holidays = new MemoryTable({ idKey: 'id', rows: HOLIDAYS })

const sources = {
    person: { records: new MemoryTable({ idKey: 'personid', rows: PEOPLE }), metadata: PERSON_METADATA, columns: PERSON_COLUMNS },
    tag: { records: new MemoryTable({ idKey: 'tagid', rows: TAGS }), metadata: TAG_METADATA, columns: TAG_COLUMNS },
}

const lookupManyColumns: { [columnName: string]: ILookupManyColumn } = {
    assignedto: { displayName: 'People', entityName: 'person', appearance: { type: 'people' } },
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

const fieldMapping = { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' }

const views: IDatasetControlView[] = [
    { id: 'plan', name: 'Whole plan' },
    { id: 'list', name: 'Every task' },
]

const viewDefinitions: Record<string, () => IDatasetControlViewDefinition<ITaskViewData>> = {
    plan: () => ({ columns: [
        { name: 'subject', visualSizeFactor: 262 },
        { name: 'assignedto', visualSizeFactor: 84 },
        { name: 'tags', visualSizeFactor: 126 },
        //the tooltip's status pill reads this column
        { name: 'status', isHidden: true },
    ] }),
    list: () => ({
        columns: [
            { name: 'subject', visualSizeFactor: 230 },
            { name: TASK_CHECKLIST_COLUMN_NAME, visualSizeFactor: 125 },
            { name: 'status', visualSizeFactor: 115 },
            //the bars take their colour from this column
            { name: 'tags', isHidden: true },
        ],
        data: { isFlatList: true },
    }),
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: OFFICE_METADATA, columns: OFFICE_COLUMNS }),
    fieldMapping,
    getViews: async () => views,
    getView: async viewId => viewDefinitions[viewId](),
})

const taskModules = [
    createTaskDraggingModule(),
    createMemoryLookupManyModule({ sources, columns: lookupManyColumns, values: picks }),
    createMemoryTaskChecklistModule({ items: checklists }),
    createMemoryDependenciesModule({ dependencies }),
]

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' }), createFilteringModule()]

const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskDrawingModule(),
    createTaskSelectionModule(),
    createLinksModule(),
    createMemoryMarkersModule({ markers: milestones }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: holidays }),
    createTaskTooltipModule({ statusColumnName: 'status' }),
    barColours,
]

//a phone opens on the task names; pull the divider to bring the chart in
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 0 : 56}>
    <TaskGrid.Root defaultExpandedLevel={1} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} />
</TaskGantt.Split>

export const GridExample = () => <BreakpointCompactProvider>
    <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableCreation enableEditing enableDeletion stateKey='officeMovePlan' height='640px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
                <TaskGrid.DatasetControl.Settings />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <PlanAndChart />
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
</BreakpointCompactProvider>
