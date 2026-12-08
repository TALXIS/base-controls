import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import { createBarDraggingModule, createLibraryModule, createTaskDrawingModule, createTaskSelectionModule, TaskGantt } from '@talxis/base-controls/gantt'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskDrawingModule(), createTaskSelectionModule()]

const GridExample = () => {
    const [selected, setSelected] = React.useState('nothing')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.addEventListener('onRecordsSelected', () => {
                const subjects = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id]?.getValue('subject'))
                setSelected(subjects.length > 0 ? subjects.join(', ') : 'nothing')
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskDatasetControl onLoad={loadTasks} onSetup={onSetup} enableCreation enableEditing height='560px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <TaskGantt.ZoomSlider />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGantt.Split defaultGanttSize={60}>
                    <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
                    <TaskGantt modules={ganttModules} />
                </TaskGantt.Split>
            </DatasetControl.Body>
        </TaskDatasetControl>
        <MessageBar>Selected: {selected}</MessageBar>
    </Stack>
}
