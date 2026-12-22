import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const DELIVERED = 3

const STATUSES = [
    { Value: 1, Label: 'Booked', Color: '#605e5c' },
    { Value: 2, Label: 'In transit', Color: '#0078d4' },
    { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
    { Value: 4, Label: 'Delayed', Color: '#d13438' },
]

const COLUMNS: IColumn[] = [
    { name: 'shipment', displayName: 'Shipment', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, metadata: { Precision: 0 }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'ETA', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
    { name: 'notes', displayName: 'Notes', dataType: DataTypes.SingleLineText, visualSizeFactor: 220 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

const SHIPMENTS = [
    { id: 's1', shipment: 'SH-2041', route: 'Rotterdam → Prague', status: 2, weight: 1840, eta: inDays(2), notes: '' },
    { id: 's2', shipment: 'SH-2042', route: 'Hamburg → Vienna', status: DELIVERED, weight: 920, eta: inDays(-3), notes: 'Signed by P. Weber' },
    { id: 's3', shipment: 'SH-2043', route: 'Gdańsk → Brno', status: 4, weight: 2310, eta: inDays(1), notes: 'Held at customs' },
    { id: 's4', shipment: 'SH-2044', route: 'Antwerp → Bratislava', status: DELIVERED, weight: 640, eta: inDays(-6), notes: '' },
    { id: 's5', shipment: 'SH-2045', route: 'Trieste → Budapest', status: 1, weight: 1275, eta: inDays(9), notes: '' },
]

export const isDelivered = (shipment: IRecord) => Number(shipment.getValue('status')) === DELIVERED

export const loadShipments = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'shipment', LogicalName: 'shipment' },
    }),
})
