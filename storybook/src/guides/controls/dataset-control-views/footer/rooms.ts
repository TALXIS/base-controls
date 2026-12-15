import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Room', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'floor', displayName: 'Floor', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
]

const ROOMS = [
    ['Aurora', 'Floor 1', 12], ['Birch', 'Floor 1', 4], ['Cedar', 'Floor 1', 6],
    ['Delta', 'Floor 2', 20], ['Elm', 'Floor 2', 4], ['Fjord', 'Floor 2', 8],
    ['Granite', 'Floor 3', 10], ['Harbour', 'Floor 3', 6], ['Iris', 'Floor 3', 2], ['Juniper', 'Floor 3', 14],
    ['Kestrel', 'Floor 4', 30], ['Linden', 'Floor 4', 6],
].map(([name, floor, seats], index) => ({ roomid: `r${index + 1}`, name, floor, seats }))

export const createRoomsProvider = () => new MemoryDataProvider({
    dataSource: ROOMS,
    metadata: { PrimaryIdAttribute: 'roomid', PrimaryNameAttribute: 'name', LogicalName: 'room', QuickFindColumns: ['name', 'floor'] },
    columns: COLUMNS,
    pageSize: 50,
})
