import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const IN_TRANSIT = 1
export const DELIVERED = 2
export const DELAYED = 3

const daysAgo = (days: number) => dayjs().subtract(days, 'day').format('YYYY-MM-DD')

const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 230, metadata: { OptionSet: [
        { Value: IN_TRANSIT, Label: 'In transit', Color: '#0078d4' },
        { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
        { Value: DELAYED, Label: 'Delayed', Color: '#d13438' },
    ] } },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, visualSizeFactor: 120, metadata: { Precision: 1 } },
    { name: 'shipped', displayName: 'Shipped', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'tracking', displayName: 'Tracking no.', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const SHIPMENTS = [
    { shipmentid: 's1', tracking: 'SHP-10482', destination: 'Berlin', carrier: 'DHL', weight: 12.5, shipped: daysAgo(2), status: IN_TRANSIT },
    { shipmentid: 's2', tracking: 'SHP-10483', destination: 'Vienna', carrier: 'UPS', weight: 4.2, shipped: daysAgo(5), status: DELIVERED },
    { shipmentid: 's3', tracking: 'SHP-10484', destination: 'Prague', carrier: 'DHL', weight: 31, shipped: daysAgo(4), status: DELAYED },
    { shipmentid: 's4', tracking: 'SHP-10485', destination: 'Warsaw', carrier: 'FedEx', weight: 8.7, shipped: daysAgo(1), status: IN_TRANSIT },
    { shipmentid: 's5', tracking: 'SHP-10486', destination: 'Budapest', carrier: 'UPS', weight: 24.4, shipped: daysAgo(6), status: DELIVERED },
    { shipmentid: 's6', tracking: 'SHP-10487', destination: 'Munich', carrier: 'FedEx', weight: 2.1, shipped: daysAgo(1), status: IN_TRANSIT },
    { shipmentid: 's7', tracking: 'SHP-10488', destination: 'Zurich', carrier: 'UPS', weight: 6.6, shipped: daysAgo(3), status: IN_TRANSIT },
]

export const createShipmentsProvider = () => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'tracking', LogicalName: 'shipment' },
    columns: SHIPMENT_COLUMNS,
})
