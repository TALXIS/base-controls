import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const WAITING = 1
export const PACKED = 2
export const SHIPPED = 3

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'items', displayName: 'Items', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'country', displayName: 'Ships to', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: WAITING, Label: 'Waiting', Color: '#c19c00' },
        { Value: PACKED, Label: 'Packed', Color: '#0078d4' },
        { Value: SHIPPED, Label: 'Shipped', Color: '#107c10' },
    ] } },
]

export const ORDERS = [
    { orderid: 'o1', number: 'WO-2201', customer: 'Alpine Ski House', items: 4, country: 'Austria', status: SHIPPED },
    { orderid: 'o2', number: 'WO-2202', customer: 'Tailspin Toys', items: 12, country: 'Germany', status: WAITING },
    { orderid: 'o3', number: 'WO-2203', customer: 'Proseware', items: 2, country: 'Slovakia', status: PACKED },
    { orderid: 'o4', number: 'WO-2204', customer: 'Northwind Traders', items: 7, country: 'Czechia', status: WAITING },
    { orderid: 'o5', number: 'WO-2205', customer: 'Litware', items: 1, country: 'Poland', status: WAITING },
    { orderid: 'o6', number: 'WO-2206', customer: 'Woodgrove Bank', items: 3, country: 'Hungary', status: SHIPPED },
]

export const createOrdersProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'order' },
        columns: ORDER_COLUMNS,
    })
    provider.setSelectedRecordIds(['o2', 'o4'])
    return provider
}
