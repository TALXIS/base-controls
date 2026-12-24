import React from 'react'
import { BreakpointCompactProvider, createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryDependenciesModule, createTaskEditingModule, DatasetControl, IGantt, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, TaskGantt, TaskGrid, useCompact } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { DEPENDENCIES } from './dependencies'
import { SchedulingTaskStore } from './scheduling'
import { PLAN_DAYS, TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: DEPENDENCIES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new SchedulingTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }, dependencies),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createLinksModule()]

//leaves room for a plan that slips
const showThePlan = (gantt: IGantt) => {
    gantt.zooming.zoomToRange(PLAN_DAYS)
}

//on a phone the tasks keep most of the width
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 30 : 55}>
    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} onReady={showThePlan} />
</TaskGantt.Split>

const GridExample = () => <BreakpointCompactProvider>
    <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='520px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <PlanAndChart />
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
</BreakpointCompactProvider>
