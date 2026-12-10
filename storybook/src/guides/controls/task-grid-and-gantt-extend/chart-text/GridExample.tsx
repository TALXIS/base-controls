import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/base-controls/data'
import { PLAN_START, TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { createChartTextModule } from './chartText'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createChartTextModule(PLAN_START)]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
