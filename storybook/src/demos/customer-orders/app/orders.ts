import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'
import dayjs from 'dayjs'
import { getProduct } from './products'

export interface ILine {
    lineid: string
    product: number
    quantity: number
    /** In percent. */
    discount: number
}

export interface IOrder {
    orderid: string
    number: string
    customer: number | null
    status: number
    deliverydate: string | null
    notes: string
    total: number
    lines: ILine[]
}

export const SHIPPED = 3

export const STATUSES = [
    { Value: 1, Label: 'Draft', Color: '#8a8886' },
    { Value: 2, Label: 'Confirmed', Color: '#0078d4' },
    { Value: SHIPPED, Label: 'Shipped', Color: '#107c10' },
]

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Adventure Works', 'Tailspin Toys', 'Woodgrove Bank', 'Litware', 'Alpine Ski House', 'Proseware'].map((name, index) => ({ Value: index + 1, Label: name, Color: '' }))

export const ORDER_METADATA = { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'order', QuickFindColumns: ['number', 'customer'] }

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.OptionSet, visualSizeFactor: 200, metadata: { RequiredLevel: 2, OptionSet: CUSTOMERS } },
    { name: 'deliverydate', displayName: 'Delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: { RequiredLevel: 2, Behavior: DateTimeBehavior.DateOnly } },
    { name: 'total', displayName: 'Total', dataType: DataTypes.Currency, visualSizeFactor: 130, aggregation: { aggregationFunction: 'sum' } },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: STATUSES } },
    { name: 'notes', displayName: 'Notes', dataType: DataTypes.Multiple, isHidden: true },
]

export const getLineTotal = (line: Pick<ILine, 'product' | 'quantity' | 'discount'>) => (getProduct(line.product)?.price ?? 0) * line.quantity * (1 - line.discount / 100)

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const createOrder = (number: number, customer: number, status: number, days: number, notes: string, lines: [product: number, quantity: number, discount: number][]): IOrder => {
    const orderLines = lines.map(([product, quantity, discount], index) => ({ lineid: `${number}-${index}`, product, quantity, discount }))
    return { orderid: `o${number}`, number: `SO-${number}`, customer, status, deliverydate: inDays(days), notes, lines: orderLines, total: orderLines.reduce((sum, line) => sum + getLineTotal(line), 0) }
}

let orders = [
    createOrder(1042, 1, 1, 2, 'Second floor, lift from the back entrance.', [[1, 12, 5], [2, 12, 0], [4, 12, 0]]),
    createOrder(1041, 2, 2, 6, '', [[3, 20, 10], [4, 20, 0]]),
    createOrder(1040, 3, 2, 4, 'Call Kim an hour before.', [[7, 2, 0], [2, 16, 5]]),
    createOrder(1039, 4, 1, 9, '', [[6, 8, 0], [4, 8, 0]]),
    createOrder(1038, 5, 2, 3, 'Deliver after 6 PM.', [[1, 6, 0], [6, 6, 0], [5, 2, 0]]),
    createOrder(1037, 6, 3, -5, '', [[2, 10, 0], [3, 10, 0]]),
    createOrder(1036, 2, 3, -6, '', [[1, 4, 0]]),
    createOrder(1035, 7, 2, 11, 'Two deliveries, the tables first.', [[7, 1, 0], [2, 8, 0], [5, 1, 0]]),
    createOrder(1034, 8, 2, 13, '', [[3, 6, 0], [4, 6, 0]]),
]

//stands in for your API, which stores an order and its lines in one call
export const ordersApi = {
    getAll: () => orders,
    get: (orderId?: string): IOrder => orders.find(order => order.orderid === orderId)
        ?? { orderid: crypto.randomUUID(), number: `SO-${1034 + orders.length}`, customer: null, status: 1, deliverydate: null, notes: '', total: 0, lines: [] },
    save: async (saved: IOrder) => {
        await new Promise(resolve => setTimeout(resolve, 600))
        orders = orders.some(order => order.orderid === saved.orderid) ? orders.map(order => order.orderid === saved.orderid ? saved : order) : [saved, ...orders]
    },
}
