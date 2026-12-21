import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const CATEGORIES = [
    { Value: 1, Label: 'Seating', Color: '#0078d4' },
    { Value: 2, Label: 'Desks', Color: '#8764b8' },
    { Value: 3, Label: 'Lighting', Color: '#c19c00' },
]

const COLUMNS: IColumn[] = [
    { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 110 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const PRODUCTS = [
    { id: 'p1', product: 'Aalto lounge chair', category: 1, stock: 42, reorder: 10, price: 389 },
    { id: 'p2', product: 'Birch standing desk', category: 2, stock: 0, reorder: 5, price: 749 },
    { id: 'p3', product: 'Copper pendant lamp', category: 3, stock: 6, reorder: 12, price: 129 },
    { id: 'p4', product: 'Danish dining chair', category: 1, stock: 18, reorder: 8, price: 159 },
    { id: 'p5', product: 'Elm writing desk', category: 2, stock: 3, reorder: 4, price: 520 },
    { id: 'p6', product: 'Fjord floor lamp', category: 3, stock: 27, reorder: 6, price: 210 },
]

export const getStock = (product: IRecord) => Number(product.getValue('stock'))

export const isLow = (product: IRecord) => getStock(product) < Number(product.getValue('reorder'))

export const loadProducts = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PRODUCTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'product', LogicalName: 'product' },
    }),
})
