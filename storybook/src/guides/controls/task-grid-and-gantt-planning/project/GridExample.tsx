import React from 'react'
import { createMemoryProjectModule, createTaskEditingModule, DatasetControl, IMemoryProject, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createMarkersModule, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/client-libraries'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { PROJECTS } from './project'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const projects = new MemoryTable<IMemoryProject>({ idKey: 'id', rows: PROJECTS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryProjectModule({ projects, projectId: 'relaunch' })]
const gridModules = [createTaskEditingModule()]
//marks today and the project's start and end
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createMarkersModule({ project: { color: '#8764b8', lineStyle: 'solid' } })]

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskDatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={60}>
            <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
