import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Alpine Ski House']

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'orderdate', displayName: 'Ordered on', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

export const ORDERS = Array.from({ length: 64 }, (_, index) => ({
    orderid: `o${index + 1}`,
    number: `SO-${1001 + index}`,
    customer: CUSTOMERS[(index * 5) % CUSTOMERS.length],
    status: 1 + (index * 7) % 3,
    amount: 120 + (index * 379) % 2900,
    orderdate: dayjs().subtract(Math.floor(index / 3), 'day').format('YYYY-MM-DD'),
}))

export const createOrdersProvider = (pageSize: number) => new MemoryDataProvider({
    dataSource: ORDERS,
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder' },
    columns: ORDER_COLUMNS,
    pageSize,
})
