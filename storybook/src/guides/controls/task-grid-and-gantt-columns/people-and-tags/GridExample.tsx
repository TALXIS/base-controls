import React from 'react'
import { createFilteringModule, createMemoryLookupManyModule, createTaskEditingModule, DatasetControl, ILookupManyColumn, IMemoryLookupManyValues, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskDatasetControl, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { PEOPLE, PERSON_COLUMNS, PERSON_METADATA, TAG_COLUMNS, TAG_METADATA, TAGS, VALUES } from './people'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const values = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId', rows: VALUES })

const sources = {
    person: { records: new MemoryTable({ idKey: 'personid', rows: PEOPLE }), metadata: PERSON_METADATA, columns: PERSON_COLUMNS },
    tag: { records: new MemoryTable({ idKey: 'tagid', rows: TAGS }), metadata: TAG_METADATA, columns: TAG_COLUMNS },
}

const columns: Record<string, ILookupManyColumn> = {
    assignedto: { displayName: 'People', entityName: 'person', appearance: { type: 'people' } },
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({
        columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: 'assignedto', visualSizeFactor: 140 }, { name: 'tags', visualSizeFactor: 180 }, { name: 'due', visualSizeFactor: 120 }],
    }),
})

const taskModules = [createMemoryLookupManyModule({ sources, columns, values })]
const gridModules = [createTaskEditingModule(), createFilteringModule()]

const GridExample = () => <TaskDatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='480px'>
    <DatasetControl.Body>
        <TaskGrid defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskDatasetControl>
