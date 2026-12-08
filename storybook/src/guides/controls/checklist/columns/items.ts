import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Send the welcome email', completed: true, owner: 'Hannah Berg', duedate: inDays(-9), stackrank: '0|100000:' },
        { itemid: '2', name: 'Set up the laptop', completed: false, owner: 'Kofi Mensah', duedate: inDays(-3), stackrank: '0|200000:' },
        { itemid: '3', name: 'Order the door badge', completed: false, owner: 'Hannah Berg', duedate: inDays(-1), stackrank: '0|300000:' },
        { itemid: '4', name: 'Book the team lunch', completed: false, owner: 'Luis Ortega', duedate: inDays(4), stackrank: '0|400000:' },
        { itemid: '5', name: 'Pick a buddy', completed: false, owner: 'Luis Ortega', duedate: inDays(6), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'onboardingitem' },
    columns: [
        { name: 'name', displayName: 'Step', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
