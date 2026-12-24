import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const CUSTOMER_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
]

const CUSTOMERS = [
    { customerid: 'c1', name: 'Contoso', city: 'Prague' },
    { customerid: 'c2', name: 'Fabrikam', city: 'Vienna' },
    { customerid: 'c3', name: 'Northwind', city: 'Berlin' },
    { customerid: 'c4', name: 'Litware', city: 'Hamburg' },
    { customerid: 'c5', name: 'Tailspin Toys', city: 'Brno' },
]

const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'item', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 100 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
]

const ITEMS = ['Office chairs', 'Desk lamps', 'Monitor arms', 'Whiteboards', 'Standing desks', 'Filing cabinets', 'Footrests']

const ORDERS = Array.from({ length: 60 }, (_, index) => ({
    orderid: `o${index}`,
    customerid: CUSTOMERS[(index * 3 + index % 4) % CUSTOMERS.length].customerid,
    number: `SO-${2060 - index}`,
    item: ITEMS[(index * 5) % ITEMS.length],
    amount: 120 + (index * 379) % 2900,
    status: index < 14 ? 1 + index % 2 : 3,
}))

export const loadCustomers = async () => {
    const provider = new MemoryDataProvider({
        dataSource: CUSTOMERS,
        columns: CUSTOMER_COLUMNS,
        metadata: { PrimaryIdAttribute: 'customerid', PrimaryNameAttribute: 'name', LogicalName: 'customer' },
    })
    provider.setSelectedRecordIds(['c1'])
    return { provider }
}

export const loadOrders = async (customer: IRecord) => ({
    provider: new MemoryDataProvider({
        dataSource: ORDERS.filter(order => order.customerid === customer.getRecordId()),
        columns: ORDER_COLUMNS,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder', QuickFindColumns: ['number', 'item'] },
        pageSize: 5,
    }),
})
