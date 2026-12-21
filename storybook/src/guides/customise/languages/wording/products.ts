import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const CATEGORIES = [
    { Value: 1, Label: 'Coffee', Color: '#8a5a3b' },
    { Value: 2, Label: 'Tea', Color: '#2f7d4f' },
    { Value: 3, Label: 'Equipment', Color: '#4f6b7a' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 120 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 100 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
]

const PRODUCTS = [
    { productid: 'p1', name: 'Ethiopia Yirgacheffe, 1 kg', category: 1, supplier: 'Addis Green Coffee', price: 32.5, stock: 84 },
    { productid: 'p2', name: 'Colombia Huila, 1 kg', category: 1, supplier: 'Cafetal Andino', price: 27.9, stock: 120 },
    { productid: 'p3', name: 'Darjeeling First Flush, 250 g', category: 2, supplier: 'Himalaya Leaf', price: 18.4, stock: 36 },
    { productid: 'p4', name: 'Sencha Kagoshima, 250 g', category: 2, supplier: 'Kyushu Tea Works', price: 15.2, stock: 52 },
    { productid: 'p5', name: 'Burr grinder E65', category: 3, supplier: 'Mahlwerk', price: 1890, stock: 4 },
    { productid: 'p6', name: 'Milk jug, 600 ml', category: 3, supplier: 'Barista Supply', price: 24, stock: 65 },
]

export const loadProducts = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PRODUCTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product', QuickFindColumns: ['name', 'supplier'] },
    }),
})
