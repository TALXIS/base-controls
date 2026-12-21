import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IMemoryTaskChecklistItem, MemoryTable, sortChecklistProvider } from '@talxis/base-controls'
import { DataTypes, IMemoryDataProviderOptions, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'iscompleted' }

const byRank = (left: IRecord, right: IRecord) => left.getValue('stackrank') < right.getValue('stackrank') ? -1 : 1

//keeps one task's items in the shared table, in the order the list shows them
class TaskItemsProvider extends MemoryDataProvider {
    private _taskId: string
    private _items: MemoryTable<IMemoryTaskChecklistItem>

    constructor(options: IMemoryDataProviderOptions, taskId: string, items: MemoryTable<IMemoryTaskChecklistItem>) {
        super(options)
        this._taskId = taskId
        this._items = items
    }

    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        const result = await super.onRecordSave(record)
        const others = this.getRecords().filter(item => item.getRecordId() !== record.getRecordId())
        const rows = [...others, record].sort(byRank).map(item => ({
            id: item.getRecordId(),
            taskId: this._taskId,
            name: item.getValue('name'),
            isCompleted: item.getValue('iscompleted') === '1',
        }))
        this._items.delete(this._items.getRows(row => row.taskId === this._taskId).map(row => row.id))
        this._items.insert(rows)
        return result
    }

    public async onRecordsDelete(recordIds: string[]) {
        this._items.delete(recordIds)
        return super.onRecordsDelete(recordIds)
    }
}

interface ITaskChecklistProps {
    taskId: string
    items: MemoryTable<IMemoryTaskChecklistItem>
}

export const TaskChecklist = (props: ITaskChecklistProps) => {
    const [provider] = React.useState(() => new TaskItemsProvider({
        dataSource: props.items.getRows(row => row.taskId === props.taskId).map((row, index) => ({
            itemid: row.id,
            name: row.name,
            iscompleted: row.isCompleted,
            stackrank: `0|${String((index + 1) * 10000).padStart(6, '0')}:`,
        })),
        metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'checklistitem' },
        columns: [
            { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText },
            { name: 'iscompleted', displayName: 'Done', dataType: DataTypes.TwoOptions },
            { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        ],
    }, props.taskId, props.items))

    return <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='320px'>
        <DatasetControl.Body>
            <Checklist.Root fieldMapping={FIELD_MAPPING} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
