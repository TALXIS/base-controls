import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'currency', displayName: 'Currency', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const day = (offset: number) => dayjs().add(offset, 'day').format('YYYY-MM-DD')

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-3051', supplier: 'Nordic Timber AB', currency: 'SEK', amount: 48200, due: day(5) },
    { invoiceid: 'i2', number: 'INV-3052', supplier: 'Alpen Metall GmbH', currency: 'EUR', amount: 12750, due: day(8) },
    { invoiceid: 'i3', number: 'INV-3053', supplier: 'Polska Tkanina', currency: 'PLN', amount: 23900, due: day(10) },
    { invoiceid: 'i4', number: 'INV-3054', supplier: 'Budapest Glass Kft.', currency: 'HUF', amount: 1480000, due: day(12) },
    { invoiceid: 'i5', number: 'INV-3055', supplier: 'Contoso Logistics', currency: 'USD', amount: 6400, due: day(26) },
    { invoiceid: 'i6', number: 'INV-3056', supplier: 'Moravian Steel', currency: 'CZK', amount: 312000, due: day(29) },
    { invoiceid: 'i7', number: 'INV-3057', supplier: 'Fabrikam Paints', currency: 'EUR', amount: 3150, due: day(33) },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice', QuickFindColumns: ['number', 'supplier'] },
    columns: INVOICE_COLUMNS,
    pageSize: 5,
})
