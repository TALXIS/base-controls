import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sign the lease', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Hire two baristas', completed: true, stackrank: '0|200000:' },
        { itemid: '3', name: 'Order the coffee machine', completed: false, stackrank: '0|300000:' },
        { itemid: '4', name: 'Pass the food hygiene check', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Print the menus', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'openingitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
