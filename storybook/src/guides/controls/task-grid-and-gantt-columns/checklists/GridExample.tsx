import React from 'react'
import { createMemoryTaskChecklistModule, DatasetControl, IMemoryTaskChecklistItem, ITaskGridLoadResult, ITaskRuntime, MemoryTable, Panel, TASK_CHECKLIST_COLUMN_NAME, TaskGrid } from '@talxis/frontend'
import type { IRawRecord } from '@talxis/frontend/data'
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
            columns: [{ name: 'subject', visualSizeFactor: 190 }, { name: TASK_CHECKLIST_COLUMN_NAME, visualSizeFactor: 100 }, { name: 'owner', visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 100 }],
        }),
    })

    const closeChecklist = () => {
        opened?.close()
        setOpened(undefined)
    }

    return <>
        <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} height='360px'>
            <DatasetControl.Body>
                <TaskGrid.Root defaultExpandedLevel={0} />
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <Panel isOpen={!!opened} headerText={opened && tasks.getRow(opened.taskId)?.subject} isLightDismiss onDismiss={closeChecklist}>
            {opened && <TaskChecklist taskId={opened.taskId} items={items} />}
        </Panel>
    </>
}
