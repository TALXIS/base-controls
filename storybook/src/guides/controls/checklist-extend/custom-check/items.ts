import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'The Left Hand of Darkness', completed: true, owner: 'Ursula K. Le Guin', duedate: inDays(-3), stackrank: '0|100000:' },
        { itemid: '2', name: 'Piranesi', completed: true, owner: 'Susanna Clarke', duedate: inDays(2), stackrank: '0|200000:' },
        { itemid: '3', name: 'The Remains of the Day', completed: false, owner: 'Kazuo Ishiguro', duedate: inDays(5), stackrank: '0|300000:' },
        { itemid: '4', name: 'Things Fall Apart', completed: false, owner: 'Chinua Achebe', duedate: inDays(9), stackrank: '0|400000:' },
        { itemid: '5', name: 'A Wizard of Earthsea', completed: false, owner: 'Ursula K. Le Guin', duedate: inDays(14), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'loan' },
    columns: [
        { name: 'name', displayName: 'Book', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Author', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
        { name: 'duedate', displayName: 'Due back', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    ],
})
