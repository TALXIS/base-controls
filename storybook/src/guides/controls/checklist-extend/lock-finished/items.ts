import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Reconcile the bank accounts', completed: true, owner: 'Marta Kos', duedate: inDays(-6), stackrank: '0|100000:' },
        { itemid: '2', name: 'Post the payroll journal', completed: true, owner: 'Leo Brandt', duedate: inDays(-4), stackrank: '0|200000:' },
        { itemid: '3', name: 'Accrue open invoices', completed: false, owner: 'Leo Brandt', duedate: inDays(1), stackrank: '0|300000:' },
        { itemid: '4', name: 'Count the stock', completed: false, owner: 'Marta Kos', duedate: inDays(3), stackrank: '0|400000:' },
        { itemid: '5', name: 'Send the board pack', completed: false, owner: 'Sofia Reyes', duedate: inDays(7), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'closeitem' },
    columns: [
        { name: 'name', displayName: 'Task', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    ],
})
