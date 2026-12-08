import React from 'react'
import dayjs from 'dayjs'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createLibraryModule, createTaskTooltipModule, IGantt, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createTaskTooltipModule()]

const colourBars = (gantt: IGantt) => {
    gantt.services.observe('tasks', ganttTasks => ganttTasks.hooks.task.add((task, { record }) => {
        const isDone = Number(record.getValue('done')) === 100
        const isLate = !isDone && dayjs(record.getValue('due')).isBefore(dayjs(), 'day')
        task.color = isDone ? '#107c10' : isLate ? '#d13438' : undefined
    }))
}

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} enableEditing height='480px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={55}>
            <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt modules={ganttModules} onSetup={colourBars} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskDatasetControl>
