import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const LOCKED = { IsValidForUpdate: false }

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 160, metadata: LOCKED },
    { name: 'cost', displayName: 'Cost', dataType: DataTypes.Currency, visualSizeFactor: 100, metadata: LOCKED },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 100 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 120, metadata: LOCKED },
]

const PRODUCTS = [
    { productid: 'p1', name: 'Desk lamp', cost: 18, price: 39, supplier: 'Contoso' },
    { productid: 'p2', name: 'Office chair', cost: 110, price: 149, supplier: 'Fabrikam' },
    { productid: 'p3', name: 'Monitor arm', cost: 42, price: 79, supplier: 'Contoso' },
    { productid: 'p4', name: 'Whiteboard', cost: 55, price: 99, supplier: 'Northwind' },
    { productid: 'p5', name: 'Footrest', cost: 14, price: 29, supplier: 'Litware' },
    { productid: 'p6', name: 'Filing cabinet', cost: 88, price: 135, supplier: 'Fabrikam' },
]

//stands in for your server, which takes or refuses each product by itself
class PricesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord) {
        await new Promise(resolve => setTimeout(resolve, 400))
        if (Number(record.getValue('price')) < Number(record.getValue('cost'))) {
            const message = `Refused: under the cost of ${record.getFormattedValue('cost')}`
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'price', message }] }
        }
        return super.onRecordSave(record)
    }
}

export const loadPrices = async () => ({
    provider: new PricesProvider({
        dataSource: PRODUCTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    }),
})
