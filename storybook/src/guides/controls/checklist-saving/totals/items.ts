import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Paint the walls', completed: true, owner: 'Marta Kos', estimate: 16, stackrank: '0|100000:' },
        { itemid: '2', name: 'Fit the counter', completed: true, owner: 'Leo Brandt', estimate: 8, stackrank: '0|200000:' },
        { itemid: '3', name: 'Install the coffee machine', completed: false, owner: 'Leo Brandt', estimate: 4, stackrank: '0|300000:' },
        { itemid: '4', name: 'Hang the menu boards', completed: false, owner: 'Sofia Reyes', estimate: 3, stackrank: '0|400000:' },
        { itemid: '5', name: 'Deep clean before opening', completed: false, owner: 'Marta Kos', estimate: 6, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'fitoutitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 280 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
        { name: 'estimate', displayName: 'Hours', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    ],
})
