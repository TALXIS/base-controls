import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const ORDER_COUNT = 5000
const NEW = 1
const PACKING = 2
export const SHIPPED = 3
const ON_HOLD = 4

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind Traders', 'Litware', 'Tailspin Toys', 'Woodgrove Bank', 'Proseware', 'Alpine Ski House', 'Adventure Works', 'Wide World Importers']
const OWNERS = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim', 'Eva Horák']

const ORDER_COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 165 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: NEW, Label: 'New', Color: '#0078d4' },
        { Value: PACKING, Label: 'Packing', Color: '#c19c00' },
        { Value: SHIPPED, Label: 'Shipped', Color: '#107c10' },
        { Value: ON_HOLD, Label: 'On hold', Color: '#d13438' },
    ] } },
    { name: 'packed', displayName: 'Packed', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 130 },
    { name: 'promised', displayName: 'Promised for', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 125, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Handled by', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, visualSizeFactor: 105, metadata: { IsValidForUpdate: false } },
]

//the same orders on every load, around today
const createOrders = () => {
    let seed = 1360
    const next = (count: number) => Math.floor((seed = (seed * 16807) % 2147483647) / 2147483647 * count)
    const today = dayjs()
    return Array.from({ length: ORDER_COUNT }, (_, index) => {
        const customer = CUSTOMERS[next(CUSTOMERS.length)]
        const status = [NEW, NEW, PACKING, PACKING, SHIPPED, SHIPPED, SHIPPED, SHIPPED, ON_HOLD][next(9)]
        const packed = status === SHIPPED ? 100 : status === NEW ? 0 : 5 * (1 + next(19))
        const amount = 90 + Math.round(next(1000) ** 2 / 100) * 3
        const promised = today.add(status === SHIPPED ? -next(60) : next(40) - 4, 'day').format('YYYY-MM-DD')
        return { orderid: `o${index + 1}`, number: `SO-${10001 + index}`, customer, status, packed, amount, promised, owner: OWNERS[next(OWNERS.length)] }
    })
}

export const createOrdersProvider = () => new MemoryDataProvider({
    dataSource: createOrders(),
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder' },
    columns: ORDER_COLUMNS,
    pageSize: ORDER_COUNT,
})
