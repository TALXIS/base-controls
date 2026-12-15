import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Room', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'floor', displayName: 'Floor', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'screen', displayName: 'Screen', dataType: DataTypes.TwoOptions, visualSizeFactor: 90 },
]

const ROOMS = [
    ['Aurora', 'Floor 1', 12, true], ['Birch', 'Floor 1', 4, false], ['Cedar', 'Floor 1', 6, true],
    ['Delta', 'Floor 2', 20, true], ['Elm', 'Floor 2', 4, false], ['Fjord', 'Floor 2', 8, true],
    ['Granite', 'Floor 3', 10, true], ['Harbour', 'Floor 3', 6, false], ['Iris', 'Floor 3', 2, false], ['Juniper', 'Floor 3', 14, true],
    ['Kestrel', 'Floor 4', 30, true], ['Linden', 'Floor 4', 6, true],
].map(([name, floor, seats, screen], index) => ({ roomid: `r${index + 1}`, name, floor, seats, screen }))

export const createRoomsProvider = () => new MemoryDataProvider({
    dataSource: ROOMS,
    metadata: { PrimaryIdAttribute: 'roomid', PrimaryNameAttribute: 'name', LogicalName: 'room', QuickFindColumns: ['name', 'floor'] },
    columns: COLUMNS,
    pageSize: 50,
})
