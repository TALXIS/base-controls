import React from 'react'
import { createMemoryTemplatesModule, createRowSelectionModule, createTaskEditingModule, DatasetControl, IMemoryTemplate, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { TEMPLATES } from './templates'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const templates = new MemoryTable<IMemoryTemplate>({ idKey: 'id', rows: TEMPLATES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

//the template's tasks are created in the table the task store reads
const taskModules = [createMemoryTemplatesModule({ tasks, templates })]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} modules={taskModules} enableCreation enableEditing enableDeletion height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <TaskDatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskDatasetControl>
