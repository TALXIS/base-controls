import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'availability', displayName: 'Availability', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Available', Color: '#107c10' },
        { Value: 2, Label: 'Running low', Color: '#c19c00' },
        { Value: 3, Label: 'Sold out', Color: '#d13438' },
    ] } },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'Oak dining table', category: 'Furniture', stock: 14, availability: 1 },
    { productid: 'p2', name: 'Linen sofa, three seats', category: 'Furniture', stock: 3, availability: 2 },
    { productid: 'p3', name: 'Brass floor lamp', category: 'Lighting', stock: 0, availability: 3 },
    { productid: 'p4', name: 'Wool rug, 200 x 300', category: 'Textiles', stock: 22, availability: 1 },
    { productid: 'p5', name: 'Walnut bookcase', category: 'Furniture', stock: 6, availability: 1 },
    { productid: 'p6', name: 'Ceramic table lamp', category: 'Lighting', stock: 2, availability: 2 },
    { productid: 'p7', name: 'Velvet armchair', category: 'Furniture', stock: 9, availability: 1 },
    { productid: 'p8', name: 'Cotton throw', category: 'Textiles', stock: 0, availability: 3 },
    { productid: 'p9', name: 'Pendant light', category: 'Lighting', stock: 31, availability: 1 },
    { productid: 'p10', name: 'Side table', category: 'Furniture', stock: 4, availability: 2 },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
    pageSize: 5,
})
