import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid, usePcfContext } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [lastChange, setLastChange] = React.useState('Nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider => {
            const removers = [
                provider.taskEvents.addEventListener('onTasksCreated', records => setLastChange(`Tasks added: ${formatting.formatInteger(records.length)}`)),
                provider.taskEvents.addEventListener('onTasksDeleted', taskIds => setLastChange(`Tasks deleted: ${formatting.formatInteger(taskIds.length)}`)),
                provider.addEventListener('onAfterRecordSaved', result => {
                    const subject = provider.getRecordsMap()[result.recordId]?.getValue('subject')
                    const columns = result.fields.map(name => provider.getColumnsMap()[name]?.displayName ?? name)
                    setLastChange(`Saved ${subject}: ${columns.join(', ')}`)
                }),
            ]
            return () => removers.forEach(remove => remove())
        }))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskDatasetControl onLoad={loadTasks} onSetup={onSetup} enableCreation enableEditing enableDeletion height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <TaskDatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
            </DatasetControl.Body>
        </TaskDatasetControl>
        <MessageBar>Last change: {lastChange}</MessageBar>
    </Stack>
}
