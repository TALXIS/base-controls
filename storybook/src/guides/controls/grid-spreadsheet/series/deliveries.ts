import dayjs from 'dayjs'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DELIVERY_COLUMNS: IColumn[] = [
    { name: 'week', displayName: 'Week', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120, metadata: { IsValidForUpdate: false } },
    { name: 'order', displayName: 'Order no.', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    { name: 'bags', displayName: 'Bags of beans', dataType: DataTypes.WholeNone, visualSizeFactor: 130 },
    { name: 'driver', displayName: 'Driver', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const firstDelivery = dayjs().startOf('day').add(3, 'day')

const PLANNED = [
    { order: 101, delivery: firstDelivery.toISOString(), bags: 20, driver: 'Ben Carter' },
    { order: null, delivery: firstDelivery.add(1, 'week').toISOString(), bags: 25, driver: 'Eva Svobodová' },
]

const UNPLANNED = { order: null, delivery: null, bags: null, driver: null }

export const DELIVERIES = Array.from({ length: 8 }, (_, index) => ({ deliveryid: `d${index + 1}`, week: `Week ${index + 1}`, ...(PLANNED[index] ?? UNPLANNED) }))

export const createDeliveriesProvider = () => new MemoryDataProvider({
    dataSource: DELIVERIES,
    metadata: { PrimaryIdAttribute: 'deliveryid', PrimaryNameAttribute: 'week', LogicalName: 'delivery' },
    columns: DELIVERY_COLUMNS,
})
