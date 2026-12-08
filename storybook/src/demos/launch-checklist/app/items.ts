import dayjs from 'dayjs'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const PRIORITIES = [
    { Value: 0, Label: 'Low', Color: '#69797e' },
    { Value: 1, Label: 'Normal', Color: '#0f6cbd' },
    { Value: 2, Label: 'High', Color: '#a4262c' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 300, metadata: { RequiredLevel: 2 } },
    { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: PRIORITIES } },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    //in minutes, shown as hours and days
    { name: 'estimate', displayName: 'Estimate', dataType: DataTypes.WholeDuration, visualSizeFactor: 120 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

//out of rank order, so the checklist's ordering shows
const ITEMS = [
    { itemid: 'item-3', name: 'Ship the first version', completed: false, priority: 2, owner: 'Chloé Martin', duedate: inDays(-1), estimate: 960, stackrank: '0|300000:' },
    { itemid: 'item-1', name: 'Sketch the layout', completed: true, priority: 1, owner: 'Anna Novak', duedate: inDays(-12), estimate: 360, stackrank: '0|100000:' },
    { itemid: 'item-6', name: 'Announce the launch', completed: false, priority: 1, owner: 'Anna Novak', duedate: inDays(7), estimate: 240, stackrank: '0|600000:' },
    { itemid: 'item-4', name: 'Write the release notes', completed: false, priority: 1, owner: '', duedate: inDays(2), estimate: 300, stackrank: '0|400000:' },
    { itemid: 'item-2', name: 'Wire up the data', completed: true, priority: 2, owner: 'Ben Carter', duedate: inDays(-5), estimate: 720, stackrank: '0|200000:' },
    { itemid: 'item-5', name: 'Record the demo video', completed: false, priority: 0, owner: '', duedate: inDays(5), estimate: 480, stackrank: '0|500000:' },
]

//each load's provider writes saved changes back into these rows
export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: ITEMS,
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'launchitem' },
    columns: COLUMNS,
})
