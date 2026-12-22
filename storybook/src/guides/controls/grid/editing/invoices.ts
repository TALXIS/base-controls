import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const nextMonth = dayjs().add(1, 'month').date(6).format('YYYY-MM-DD')

const INVOICE_COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170, metadata: { RequiredLevel: 2 } },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 30 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'reminders', displayName: 'Reminders', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'Off', Color: '#8a8886' },
        { Value: 1, Label: 'On', Color: '#107c10' },
    ] } },
    { name: 'sentby', displayName: 'Send by', dataType: DataTypes.MultiSelectOptionSet, visualSizeFactor: 190, metadata: { OptionSet: [
        { Value: 1, Label: 'Email', Color: '#0078d4' },
        { Value: 2, Label: 'Post', Color: '#8764b8' },
        { Value: 3, Label: 'Portal', Color: '#038387' },
    ] } },
]

const INVOICES = [
    { invoiceid: 'i1', customer: 'Contoso', status: 2, amount: 12400, discount: 10, due: inDays(6), reminders: true, sentby: [1, 3] },
    { invoiceid: 'i2', customer: 'Fabrikam', status: 1, amount: 3150, discount: 45, due: nextMonth, reminders: false, sentby: [1] },
    { invoiceid: 'i3', customer: 'Northwind Traders', status: 3, amount: 8900, discount: 0, due: inDays(-9), reminders: false, sentby: [2] },
    { invoiceid: 'i4', customer: 'Litware', status: 2, amount: 21500, discount: 15, due: inDays(11), reminders: true, sentby: [1, 2] },
    { invoiceid: 'i5', customer: 'Tailspin Toys', status: 1, amount: 1780, discount: 5, due: inDays(21), reminders: true, sentby: [3] },
    { invoiceid: 'i6', customer: 'Woodgrove Bank', status: 3, amount: 46000, discount: 20, due: inDays(-14), reminders: false, sentby: [1, 2, 3] },
    { invoiceid: 'i7', customer: 'Alpine Ski House', status: 1, amount: 2450, discount: 10, due: inDays(28), reminders: true, sentby: [1] },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'customer', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
