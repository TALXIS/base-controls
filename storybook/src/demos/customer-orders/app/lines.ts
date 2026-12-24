import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRecord } from '@talxis/frontend/data'
import { getLineTotal } from './orders'
import type { ILine } from './orders'
import { getProduct, PRODUCTS } from './products'

const IN_STOCK = 1
const LAST_ONES = 2
const NOT_ENOUGH = 3

const AVAILABILITY = [
    { Value: IN_STOCK, Label: 'In stock', Color: '#107c10' },
    { Value: LAST_ONES, Label: 'Last ones', Color: '#c19c00' },
    { Value: NOT_ENOUGH, Label: 'Not enough', Color: '#d13438' },
]

const COLUMNS: IColumn[] = [
    { name: 'product', displayName: 'Product', dataType: DataTypes.OptionSet, visualSizeFactor: 150, metadata: { RequiredLevel: 2, OptionSet: PRODUCTS.map(product => ({ Value: product.id, Label: product.name, Color: '' })) } },
    { name: 'quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone, visualSizeFactor: 100, metadata: { RequiredLevel: 2 } },
    { name: 'unitprice', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { IsValidForUpdate: false } },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 50 } },
    { name: 'total', displayName: 'Line total', dataType: DataTypes.Currency, visualSizeFactor: 140, metadata: { IsValidForUpdate: false } },
    { name: 'availability', displayName: 'Stock', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { IsValidForUpdate: false, OptionSet: AVAILABILITY } },
]

const getAvailability = (quantity: number, stock: number) => quantity > stock ? NOT_ENOUGH : quantity > stock * 0.8 ? LAST_ONES : IN_STOCK

//worked out again on every read, so they follow each edit
const addRules = (line: IRecord) => {
    const getStock = () => getProduct(line.getValue('product'))?.stock ?? 0
    //what is no number yet counts as none
    const getNumber = (columnName: string) => Number(line.getValue(columnName)) || 0
    const getQuantity = () => getNumber('quantity')
    const { expressions } = line
    expressions.setValueExpression('unitprice', () => getProduct(line.getValue('product'))?.price ?? null)
    expressions.setValueExpression('total', () => getLineTotal({ product: line.getValue('product'), quantity: getQuantity(), discount: getNumber('discount') }))
    expressions.setValueExpression('availability', () => line.getValue('product') ? getAvailability(getQuantity(), getStock()) : null)
    expressions.setValidationExpression('quantity', () => getQuantity() < 1
        ? { error: true, errorMessage: 'Order at least one.' }
        : { error: !!line.getValue('product') && getQuantity() > getStock(), errorMessage: `Only ${getStock()} in stock.` })
}

export const createLinesProvider = (lines: ILine[]) => {
    const provider = new MemoryDataProvider({ dataSource: lines.map(line => ({ ...line })), columns: COLUMNS, metadata: { PrimaryIdAttribute: 'lineid', PrimaryNameAttribute: 'product', LogicalName: 'orderline' } })
    provider.addEventListener('onRecordLoaded', addRules)
    return provider
}
