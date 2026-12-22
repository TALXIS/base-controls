import React from 'react'
import { BreakpointCompactProvider, createBarDraggingModule, createLibraryModule, createTaskEditingModule, createTaskTooltipModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid, useCompact } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { TaskCard } from './TaskCard'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskTooltipModule({ statusColumnName: 'status', components: { onRender: () => <TaskCard /> } }),
]

//on a phone the tasks keep most of the width
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 30 : 55}>
    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} />
</TaskGantt.Split>

const GridExample = () => <BreakpointCompactProvider>
    <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='440px'>
        <DatasetControl.Body>
            <PlanAndChart />
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
</BreakpointCompactProvider>
