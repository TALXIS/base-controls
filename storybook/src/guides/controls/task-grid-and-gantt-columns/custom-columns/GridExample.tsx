import React from 'react'
import { createMemoryCustomColumnsModule, createTaskEditingModule, DatasetControl, ICustomColumnRow, ICustomColumnValuesRow, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { BUDGET, CUSTOM_COLUMNS, CUSTOM_VALUES, RISK } from './columns'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const customColumns = new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: CUSTOM_COLUMNS })
const customValues = new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId', rows: CUSTOM_VALUES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({
        columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: BUDGET, visualSizeFactor: 120 }, { name: RISK, visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }],
    }),
})

const taskModules = [createMemoryCustomColumnsModule({ columns: customColumns, values: customValues, enableCreation: true, enableDeletion: true })]
const gridModules = [createTaskEditingModule()]

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='540px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskDatasetControl>
