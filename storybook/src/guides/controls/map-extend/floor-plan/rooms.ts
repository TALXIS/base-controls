import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

export const FREE = 1
export const BUSY = 2

export const STATUSES = [
    { Value: FREE, Label: 'Free', Color: '#107c10' },
    { Value: BUSY, Label: 'In a meeting', Color: '#d13438' },
]

//positions and sizes in percent of the floor
const ROOMS = [
    { id: 'r1', name: 'Prague', seats: 4, equipment: 'Whiteboard', status: FREE, x: 0, y: 0, width: 28, height: 38 },
    { id: 'r2', name: 'Vienna', seats: 10, equipment: 'Screen and camera', status: BUSY, x: 30, y: 0, width: 40, height: 38 },
    { id: 'r3', name: 'Berlin', seats: 6, equipment: 'Screen', status: BUSY, x: 72, y: 0, width: 28, height: 38 },
    { id: 'r4', name: 'Oslo', seats: 2, equipment: 'Phone', status: FREE, x: 0, y: 62, width: 22, height: 38 },
    { id: 'r5', name: 'Lisbon', seats: 8, equipment: 'Screen and camera', status: FREE, x: 24, y: 62, width: 34, height: 38 },
    { id: 'r6', name: 'Riga', seats: 12, equipment: 'Projector', status: BUSY, x: 60, y: 62, width: 40, height: 38 },
]

export const loadRooms = async () => ({
    provider: new MemoryDataProvider({
        dataSource: ROOMS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'room' },
        columns: [
            { name: 'name', displayName: 'Room', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone },
            { name: 'equipment', displayName: 'Equipment', dataType: DataTypes.SingleLineText },
            ...['x', 'y', 'width', 'height'].map(name => ({ name, displayName: name, dataType: DataTypes.WholeNone, isHidden: true })),
        ],
    }),
})
