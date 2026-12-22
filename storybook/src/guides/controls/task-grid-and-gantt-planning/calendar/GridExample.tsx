import React from 'react'
import { BreakpointCompactProvider, createBarDraggingModule, createLibraryModule, createMemoryNonWorkingDaysModule, createTaskEditingModule, createTaskTooltipModule, DatasetControl, IGantt, IMemoryNonWorkingDay, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid, useCompact } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { DAYS_OFF, FIT_OUT_DAYS } from './calendar'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const daysOff = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: DAYS_OFF })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskTooltipModule(),
    //weekends are days off without a row of their own
    createMemoryNonWorkingDaysModule({ nonWorkingDays: daysOff }),
]

const showTheFitOut = (gantt: IGantt) => {
    gantt.zooming.zoomToRange(FIT_OUT_DAYS)
}

//on a phone the tasks keep most of the width
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 30 : 55}>
    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} onReady={showTheFitOut} />
</TaskGantt.Split>

const GridExample = () => <BreakpointCompactProvider>
    <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='480px'>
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
