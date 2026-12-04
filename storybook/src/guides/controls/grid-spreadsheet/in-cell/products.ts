import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 105 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'onsale', displayName: 'On sale', dataType: DataTypes.TwoOptions, visualSizeFactor: 90, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper, 500 sheets', category: 1, price: 5.49, stock: 420, reorder: 150, delivery: '2027-01-11', onsale: true },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, reorder: 60, delivery: '2027-01-18', onsale: true },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, reorder: 400, delivery: '2027-01-11', onsale: false },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, reorder: 80, delivery: '2027-01-25', onsale: true },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, reorder: 20, delivery: '2027-02-01', onsale: false },
    { productid: 'p6', name: 'Stapler, heavy duty', category: 3, price: 24.5, stock: 14, reorder: 15, delivery: '2027-01-25', onsale: false },
    { productid: 'p7', name: 'Wireless mouse', category: 4, price: 19.99, stock: 58, reorder: 30, delivery: '2027-02-08', onsale: true },
    { productid: 'p8', name: 'USB-C charger', category: 4, price: 29, stock: 21, reorder: 25, delivery: '2027-02-08', onsale: true },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
})
