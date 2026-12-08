import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'Paid', Color: '#107c10' },
    { Value: 2, Label: 'Due', Color: '#c19c00' },
    { Value: 3, Label: 'Overdue', Color: '#d13438' },
]

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-1041', customer: 'Northwind Traders', status: 1, duedate: '2026-11-14', amount: 4820 },
    { invoiceid: 'i2', number: 'INV-1042', customer: 'Fabrikam', status: 3, duedate: '2026-11-21', amount: 12350 },
    { invoiceid: 'i3', number: 'INV-1043', customer: 'Contoso Pharmaceuticals', status: 2, duedate: '2026-12-12', amount: 2190 },
    { invoiceid: 'i4', number: 'INV-1044', customer: 'Tailspin Toys', status: 2, duedate: '2026-12-18', amount: 7400 },
    { invoiceid: 'i5', number: 'INV-1045', customer: 'Litware', status: 1, duedate: '2026-11-30', amount: 960 },
    { invoiceid: 'i6', number: 'INV-1046', customer: 'Woodgrove Bank', status: 3, duedate: '2026-11-25', amount: 15800 },
]

export const loadInvoices = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice', QuickFindColumns: ['number', 'customer'] },
    }),
})
