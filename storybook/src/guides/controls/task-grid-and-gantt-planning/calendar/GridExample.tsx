import React from 'react'
import dayjs from 'dayjs'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, IGantt, IMemoryMarker, IMemoryNonWorkingDay, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/client-libraries'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { DAYS_OFF, MARKERS } from './calendar'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const markers = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: MARKERS })
const daysOff = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: DAYS_OFF })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createMemoryMarkersModule({ markers }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: daysOff }),
]

const showTheNextFortnight = (gantt: IGantt) => {
    gantt.services.get('zooming').zoomToRange({ start: dayjs().subtract(4, 'day').toDate(), end: dayjs().add(10, 'day').toDate() })
}

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} enableEditing height='520px'>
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
            <TaskGantt modules={ganttModules} onReady={showTheNextFortnight} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
