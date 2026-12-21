import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const ITEMS = [
    { itemid: 'a', name: 'Book the venue', completed: true, stackrank: '0|100000:' },
    { itemid: 'b', name: 'Send the invitations', completed: true, stackrank: '0|200000:' },
    { itemid: 'c', name: 'Order the catering', completed: false, stackrank: '0|300000:' },
    { itemid: 'd', name: 'Print the badges', completed: false, stackrank: '0|400000:' },
]

const loadItems = async () => ({
    provider: sortChecklistProvider(new MemoryDataProvider({
        dataSource: ITEMS,
        metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'item' },
        columns: [
            { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 260 },
            { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
            { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        ],
    }), FIELD_MAPPING),
})

export const ChecklistTile = () => <DatasetControl.Root onLoad={loadItems} height='100%'>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} />
    </DatasetControl.Body>
</DatasetControl.Root>
