import React from 'react'
import { DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, ITaskDataProvider, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, PATH_COLUMN_NAME, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const views: IDatasetControlView[] = [
    { id: 'due', name: 'By due date' },
    { id: 'plan', name: 'Whole plan' },
]

const getView = async (viewId: string, provider: ITaskDataProvider): Promise<IDatasetControlViewDefinition<ITaskViewData>> => {
    if (viewId === 'due') {
        provider.setSorting([{ name: 'due', sortDirection: 0 }])
        return {
            columns: [{ name: 'subject', visualSizeFactor: 220 }, { name: 'due', visualSizeFactor: 120 }, { name: 'owner', visualSizeFactor: 120 }, { name: PATH_COLUMN_NAME, visualSizeFactor: 200 }],
            data: { isFlatList: true },
        }
    }
    return { columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: 'owner', visualSizeFactor: 130 }, { name: 'start', visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }, { name: 'done', visualSizeFactor: 130 }] }
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
    getViews: async () => views,
    getView,
})

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} height='540px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
            <TaskDatasetControl.Settings enableHideInactiveTasks={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid defaultExpandedLevel={0} />
    </DatasetControl.Body>
</TaskDatasetControl>
