import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const DELIVERY_COLUMNS: IColumn[] = [
    { name: 'week', displayName: 'Week', dataType: DataTypes.SingleLineText, visualSizeFactor: 100, metadata: { IsValidForUpdate: false } },
    { name: 'order', displayName: 'Order no.', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 100, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'bags', displayName: 'Bags', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'driver', displayName: 'Driver', dataType: DataTypes.SingleLineText, visualSizeFactor: 115 },
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const firstDelivery = dayjs().startOf('day').add(3, 'day')

const PLANNED = [
    { order: 101, delivery: firstDelivery.format('YYYY-MM-DD'), bags: 20, driver: 'Ben Carter' },
    { order: null, delivery: firstDelivery.add(1, 'week').format('YYYY-MM-DD'), bags: 25, driver: 'Eva Svobodová' },
]

const UNPLANNED = { order: null, delivery: null, bags: null, driver: null }

const DELIVERIES = Array.from({ length: 8 }, (_, index) => ({ deliveryid: `d${index + 1}`, week: `Week ${index + 1}`, store: 'Old Town Roastery', ...(PLANNED[index] ?? UNPLANNED) }))

export const createDeliveriesProvider = () => new MemoryDataProvider({
    dataSource: DELIVERIES,
    metadata: { PrimaryIdAttribute: 'deliveryid', PrimaryNameAttribute: 'week', LogicalName: 'delivery' },
    columns: DELIVERY_COLUMNS,
})
