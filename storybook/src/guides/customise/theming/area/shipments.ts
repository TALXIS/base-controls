import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const HELD_ID = 's2'
export const IN_TRANSIT = '1'

const STATUSES = [
    { Value: 1, Label: 'In transit', Color: '#0f6cbd' },
    { Value: 2, Label: 'Held', Color: '#d13438' },
    { Value: 3, Label: 'Delivered', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 100 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'pallets', displayName: 'Pallets', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'eta', displayName: 'Arrives', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const SHIPMENTS = [
    { shipmentid: HELD_ID, reference: 'SH-2041', route: 'Rotterdam → Kraków', status: 2, eta: inDays(3), pallets: 18 },
    { shipmentid: 's3', reference: 'SH-2044', route: 'Milan → Bologna', status: 1, eta: inDays(1), pallets: 7 },
    { shipmentid: 's4', reference: 'SH-2047', route: 'Antwerp → Ghent', status: 1, eta: inDays(4), pallets: 9 },
    { shipmentid: 's5', reference: 'SH-2050', route: 'Le Havre → Dublin', status: 1, eta: inDays(8), pallets: 14 },
    { shipmentid: 's1', reference: 'SH-2038', route: 'Hamburg → Kraków', status: 3, eta: inDays(-6), pallets: 12 },
]

export const createShipments = () => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    columns: COLUMNS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment' },
})
