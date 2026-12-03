import React from 'react'
import { createMemoryDependenciesModule, createTaskEditingModule, DatasetControl, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, IMemoryMarker, IMemoryNonWorkingDay, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/client-libraries'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { DAYS_OFF, DEPENDENCIES, MARKERS } from './calendar'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: DEPENDENCIES })
const markers = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: MARKERS })
const daysOff = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: DAYS_OFF })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createLinksModule(),
    createMemoryMarkersModule({ markers }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: daysOff }),
]

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskDatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={60}>
            <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
