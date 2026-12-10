import React from 'react'
import { createMemoryDependenciesModule, createTaskEditingModule, DatasetControl, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createLinksModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { DEPENDENCIES } from './dependencies'
import { SchedulingTaskStore } from './scheduling'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: DEPENDENCIES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new SchedulingTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }, dependencies),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createLinksModule(), createTaskTooltipModule()]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='520px'>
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
