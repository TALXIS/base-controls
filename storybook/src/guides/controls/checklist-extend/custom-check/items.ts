import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sign the lease', completed: true, owner: 'Marta Kos', duedate: inDays(-14), stackrank: '0|100000:' },
        { itemid: '2', name: 'Hire two baristas', completed: true, owner: 'Leo Brandt', duedate: inDays(-6), stackrank: '0|200000:' },
        { itemid: '3', name: 'Order the coffee machine', completed: false, owner: 'Leo Brandt', duedate: inDays(-2), stackrank: '0|300000:' },
        { itemid: '4', name: 'Pass the food hygiene check', completed: false, owner: 'Marta Kos', duedate: inDays(3), stackrank: '0|400000:' },
        { itemid: '5', name: 'Print the menus', completed: false, owner: 'Sofia Reyes', duedate: inDays(8), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'openingitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
