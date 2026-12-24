import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 105 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper', category: 1, price: 5.49, stock: 420, reorder: 150, delivery: inDays(5) },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, reorder: 60, delivery: inDays(12) },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, reorder: 400, delivery: inDays(5) },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, reorder: 80, delivery: inDays(19) },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, reorder: 20, delivery: inDays(26) },
    { productid: 'p6', name: 'Stapler, heavy duty', category: 3, price: 24.5, stock: 14, reorder: 15, delivery: inDays(19) },
    { productid: 'p7', name: 'Wireless mouse', category: 4, price: 19.99, stock: 58, reorder: 30, delivery: inDays(33) },
    { productid: 'p8', name: 'USB-C charger', category: 4, price: 29, stock: 21, reorder: 25, delivery: inDays(33) },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
})
