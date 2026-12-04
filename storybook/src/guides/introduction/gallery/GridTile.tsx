import { ClientSideGrid, createAggregationModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-1042', customer: 'Contoso', status: 1, amount: 12400 },
    { invoiceid: 'i2', number: 'INV-1043', customer: 'Fabrikam', status: 2, amount: 3150 },
    { invoiceid: 'i3', number: 'INV-1044', customer: 'Northwind', status: 3, amount: 8800 },
    { invoiceid: 'i4', number: 'INV-1045', customer: 'Litware', status: 1, amount: 5600 },
]

const loadInvoices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
        columns: [
            { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 90 },
            { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 80, metadata: { OptionSet: [
                { Value: 1, Label: 'Paid', Color: '#107c10' },
                { Value: 2, Label: 'Due', Color: '#c19c00' },
                { Value: 3, Label: 'Overdue', Color: '#d13438' },
            ] } },
            { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 100, aggregation: { aggregationFunction: 'sum' } },
        ],
    }),
})

export const GridTile = () => <DatasetControl onLoad={loadInvoices} height='100%'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule(), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl>
