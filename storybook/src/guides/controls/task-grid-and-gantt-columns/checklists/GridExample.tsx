import React from 'react'
import { createMemoryTaskChecklistModule, DatasetControl, IMemoryTaskChecklistItem, ITaskGridLoadResult, ITaskRuntime, MemoryTable, Panel, TASK_CHECKLIST_COLUMN_NAME, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { ITEMS } from './items'
import { ChecklistTaskStore } from './TaskStore'
import { TaskChecklist } from './TaskChecklist'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const items = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id', rows: ITEMS })

const taskModules = [createMemoryTaskChecklistModule({ items })]

interface IOpenedTask {
    taskId: string
    close: () => void
}

const GridExample = () => {
    const [opened, setOpened] = React.useState<IOpenedTask>()

    const openChecklist = (taskId: string) => new Promise<void>(close => setOpened({ taskId, close }))

    const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new ChecklistTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }, openChecklist),
        fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
        getViews: async () => [{ id: 'plan', name: 'Plan' }],
        getView: async () => ({
            columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: TASK_CHECKLIST_COLUMN_NAME, visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }],
        }),
    })

    const closeChecklist = () => {
        opened?.close()
        setOpened(undefined)
    }

    return <>
        <TaskDatasetControl onLoad={loadTasks} modules={taskModules} height='360px'>
            <DatasetControl.Body>
                <TaskGrid defaultExpandedLevel={0} />
            </DatasetControl.Body>
        </TaskDatasetControl>
        <Panel isOpen={!!opened} headerText={opened && tasks.getRow(opened.taskId)?.subject} isLightDismiss onDismiss={closeChecklist}>
            {opened && <TaskChecklist taskId={opened.taskId} items={items} />}
        </Panel>
    </>
}
