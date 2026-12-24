import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', status: 2, amount: 12400, due: inDays(-3) },
    { invoiceid: 'i2', number: 'INV-2042', customer: 'Fabrikam', status: 1, amount: 3150, due: inDays(14) },
    { invoiceid: 'i3', number: 'INV-2043', customer: 'Northwind Traders', status: 3, amount: 8900, due: inDays(-9) },
    { invoiceid: 'i4', number: 'INV-2044', customer: 'Litware', status: 2, amount: 21500, due: inDays(5) },
    { invoiceid: 'i5', number: 'INV-2045', customer: 'Tailspin Toys', status: 1, amount: 1780, due: inDays(21) },
    { invoiceid: 'i6', number: 'INV-2046', customer: 'Woodgrove Bank', status: 3, amount: 46000, due: inDays(-14) },
    { invoiceid: 'i7', number: 'INV-2047', customer: 'Proseware', status: 2, amount: 6300, due: inDays(8) },
    { invoiceid: 'i8', number: 'INV-2048', customer: 'Alpine Ski House', status: 1, amount: 2450, due: inDays(28) },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
