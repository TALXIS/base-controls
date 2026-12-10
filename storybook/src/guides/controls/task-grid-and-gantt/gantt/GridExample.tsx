import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskTooltipModule()]

const GridExample = () => {
    const [lastChange, setLastChange] = React.useState('nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.addEventListener('onAfterRecordSaved', result => {
                const record = provider.getRecordsMap()[result.recordId]
                setLastChange(`${record?.getValue('subject')}, ${record?.getFormattedValue('start')} to ${record?.getFormattedValue('due')}, ${record?.getFormattedValue('done')}% done`)
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskGrid.DatasetControl onLoad={loadTasks} onSetup={onSetup} enableEditing height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <TaskGantt.ZoomSlider />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGantt.Split defaultGanttSize={70}>
                    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
                    <TaskGantt.Root modules={ganttModules} />
                </TaskGantt.Split>
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <MessageBar>Last saved: {lastChange}</MessageBar>
    </Stack>
}
