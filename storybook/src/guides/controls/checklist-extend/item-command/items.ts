import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sign-in fails on Safari', completed: true, owner: 'Marta Kos', duedate: inDays(-2), stackrank: '0|100000:' },
        { itemid: '2', name: 'Totals round the wrong way', completed: false, owner: 'Leo Brandt', duedate: inDays(1), stackrank: '0|200000:' },
        { itemid: '3', name: 'Export drops the last row', completed: false, owner: null, duedate: inDays(2), stackrank: '0|300000:' },
        { itemid: '4', name: 'Dark mode hides the logo', completed: false, owner: null, duedate: inDays(4), stackrank: '0|400000:' },
        { itemid: '5', name: 'Search ignores accents', completed: false, owner: 'Sofia Reyes', duedate: inDays(6), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'bugitem' },
    columns: [
        { name: 'name', displayName: 'Bug', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    ],
})
