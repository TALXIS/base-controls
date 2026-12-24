import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 105 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
]

const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper', category: 1, price: 5.49, stock: 420, delivery: inDays(5) },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, delivery: inDays(12) },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, delivery: inDays(5) },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, delivery: inDays(19) },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, delivery: inDays(26) },
    { productid: 'p6', name: 'USB-C charger', category: 4, price: 29, stock: 21, delivery: inDays(33) },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
})
