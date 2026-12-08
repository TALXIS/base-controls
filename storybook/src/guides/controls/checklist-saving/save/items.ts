import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Book the van', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Pack the kitchen', completed: false, stackrank: '0|200000:' },
        { itemid: '3', name: 'Redirect the post', completed: false, stackrank: '0|300000:' },
        { itemid: '4', name: 'Read the meters', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Hand back the keys', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'moveitem' },
    columns: [
        { name: 'name', displayName: 'To do', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
