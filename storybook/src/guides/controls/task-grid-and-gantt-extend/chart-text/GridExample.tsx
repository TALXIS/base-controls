import React from 'react'
import dayjs from 'dayjs'
import { BreakpointCompactProvider, createBarDraggingModule, createLibraryModule, createTaskEditingModule, DatasetControl, IGantt, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid, useCompact } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { chartTextModule } from './chartText'
import { PLAN_START, TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), chartTextModule]

//leaves room for the last owners
const showThePlan = (gantt: IGantt) => {
    gantt.zooming.zoomToRange({ start: dayjs(PLAN_START).subtract(1, 'day').toDate(), end: dayjs(PLAN_START).add(42, 'day').toDate() })
}

//on a phone the tasks keep most of the width
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 30 : 55}>
    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} onReady={showThePlan} />
</TaskGantt.Split>

const GridExample = () => <BreakpointCompactProvider>
    <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='520px'>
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
