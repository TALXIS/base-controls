import React from 'react'
import { BreakpointCompactProvider, createBarDraggingModule, createLibraryModule, createMemoryMarkersModule, createMemoryProjectModule, createTaskEditingModule, DatasetControl, IMemoryMarker, IMemoryProject, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGantt, TaskGrid, useCompact } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
import { MARKERS, PROJECTS } from './project'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const projects = new MemoryTable<IMemoryProject>({ idKey: 'id', rows: PROJECTS })
const markers = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: MARKERS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryProjectModule({ projects, projectId: 'app' })]
const gridModules = [createTaskEditingModule()]
//today and the project's dates are marked without a row of their own
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createMemoryMarkersModule({ markers, project: { color: '#8764b8', lineStyle: 'solid' } })]

//on a phone the tasks keep most of the width
const PlanAndChart = () => <TaskGantt.Split defaultGanttSize={useCompact() ? 30 : 55}>
    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    <TaskGantt.Root modules={ganttModules} />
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
