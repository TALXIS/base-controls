import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const daysFromNow = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const INVOICES = [
    ['Contoso', 1240, -34, 'Anna Novak'], ['Fabrikam', 8900, -12, 'Ben Carter'], ['Northwind', 460, -9, 'Anna Novak'],
    ['Litware', 5200, -3, 'Greta Lund'], ['Proseware', 780, 2, 'Ben Carter'], ['Tailspin Toys', 6150, 6, 'Greta Lund'],
    ['Contoso', 2380, 9, 'Anna Novak'], ['Woodgrove Bank', 9400, 14, 'Ben Carter'], ['Fabrikam', 310, 21, 'Ben Carter'],
].map(([customer, amount, days, owner], index) => ({ invoiceid: `i${index}`, number: `INV-${2041 + index}`, customer, amount, due: daysFromNow(Number(days)), owner }))

export const loadInvoices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    }),
})
