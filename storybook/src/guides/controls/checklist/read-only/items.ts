import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Fire exits clear', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Extinguishers in date', completed: true, stackrank: '0|200000:' },
        { itemid: '3', name: 'Alarm tested on Monday', completed: true, stackrank: '0|300000:' },
        { itemid: '4', name: 'First aid kit restocked', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Evacuation map in every room', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'safetycheck' },
    columns: [
        { name: 'name', displayName: 'Check', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
