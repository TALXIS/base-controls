import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const DRAFT = 1
export const SENT = 2
export const PAID = 3

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 100 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 90, metadata: { OptionSet: [
        { Value: DRAFT, Label: 'Draft', Color: '#605e5c' },
        { Value: SENT, Label: 'Sent', Color: '#0078d4' },
        { Value: PAID, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const day = (offset: number) => dayjs().add(offset, 'day').format('YYYY-MM-DD')

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', amount: 4800, due: day(14), status: DRAFT },
    { invoiceid: 'i2', number: 'INV-2040', customer: 'Fabrikam', amount: 1250, due: day(9), status: SENT },
    { invoiceid: 'i3', number: 'INV-2039', customer: 'Northwind', amount: 9600, due: day(12), status: DRAFT },
    { invoiceid: 'i4', number: 'INV-2038', customer: 'Litware', amount: 2200, due: day(3), status: SENT },
    { invoiceid: 'i5', number: 'INV-2037', customer: 'Tailspin Toys', amount: 760, due: day(-6), status: PAID },
    { invoiceid: 'i6', number: 'INV-2036', customer: 'Woodgrove', amount: 15400, due: day(-11), status: PAID },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: COLUMNS,
})
