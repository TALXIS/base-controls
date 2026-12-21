import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DRAFT = 1
export const SENT = 2
export const PAID = 3

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 130 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: DRAFT, Label: 'Draft', Color: '#605e5c' },
        { Value: SENT, Label: 'Sent', Color: '#0078d4' },
        { Value: PAID, Label: 'Paid', Color: '#107c10' },
    ] } },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', amount: 4800, due: '2026-12-15', status: DRAFT },
    { invoiceid: 'i2', number: 'INV-2040', customer: 'Fabrikam', amount: 1250, due: '2026-12-12', status: SENT },
    { invoiceid: 'i3', number: 'INV-2039', customer: 'Northwind', amount: 9600, due: '2026-12-10', status: DRAFT },
    { invoiceid: 'i4', number: 'INV-2038', customer: 'Litware', amount: 2200, due: '2026-12-05', status: SENT },
    { invoiceid: 'i5', number: 'INV-2037', customer: 'Tailspin Toys', amount: 760, due: '2026-11-30', status: PAID },
    { invoiceid: 'i6', number: 'INV-2036', customer: 'Woodgrove Bank', amount: 15400, due: '2026-11-28', status: PAID },
    { invoiceid: 'i7', number: 'INV-2035', customer: 'Proseware', amount: 3100, due: '2026-11-25', status: SENT },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: COLUMNS,
})
