import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, GetDataEvent, IColumn, IRetrievedData, MemoryDataProvider } from '@talxis/frontend/data'

const COUNTRIES = ['Austria', 'Belgium', 'Czechia', 'Denmark', 'France', 'Germany', 'Hungary', 'Italy', 'Netherlands', 'Poland', 'Spain', 'Sweden']
const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Alpine Ski House', 'Wide World Importers', 'Adventure Works']
const ORDER_COUNT = 20000
const SERVER_DELAY = 500

const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'orderdate', displayName: 'Ordered on', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

//the same orders on every load
const createOrders = () => {
    const today = dayjs()
    let seed = 7
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: ORDER_COUNT }, (_, index) => ({
        orderid: `o${index + 1}`,
        number: `SO-${String(index + 1).padStart(5, '0')}`,
        country: COUNTRIES[Math.floor(next() * COUNTRIES.length)],
        customer: CUSTOMERS[Math.floor(next() * CUSTOMERS.length)],
        status: 1 + Math.floor(next() * 3),
        amount: Math.round(next() * 4000 + 50),
        orderdate: today.subtract(Math.floor(next() * 330), 'day').format('YYYY-MM-DD'),
    }))
}

const ORDERS = createOrders()

//stands in for your API: every page, group and total is a request that takes a moment
class OrdersServer extends MemoryDataProvider {
    public async getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData> {
        await new Promise(resolve => setTimeout(resolve, SERVER_DELAY))
        return super.getDataAsync(pageNumber, pageSize, previousPageNumber, event)
    }
}

export const createOrdersProvider = () => new OrdersServer({
    dataSource: ORDERS,
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder', QuickFindColumns: ['number', 'customer'] },
    columns: ORDER_COLUMNS,
    pageSize: 50,
})
