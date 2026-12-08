import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createTaskDraggingModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule()]

const GridExample = () => {
    const [lastMove, setLastMove] = React.useState('Nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.taskEvents.addEventListener('onTaskMoved', ({ movingRecord, targetRecord, position }) => {
                const where = position === 'child' ? 'into' : position
                setLastMove(`${movingRecord.getValue('subject')} ${where} ${targetRecord.getValue('subject')}`)
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskDatasetControl onLoad={loadTasks} onSetup={onSetup} modules={taskModules} enableEditing height='480px'>
            <DatasetControl.Body>
                <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
            </DatasetControl.Body>
        </TaskDatasetControl>
        <MessageBar>Last move: {lastMove}</MessageBar>
    </Stack>
}
