import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'currency', displayName: 'Currency', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-3051', supplier: 'Nordic Timber AB', currency: 'SEK', amount: 48200, due: '2026-12-15' },
    { invoiceid: 'i2', number: 'INV-3052', supplier: 'Alpen Metall GmbH', currency: 'EUR', amount: 12750, due: '2026-12-18' },
    { invoiceid: 'i3', number: 'INV-3053', supplier: 'Polska Tkanina', currency: 'PLN', amount: 23900, due: '2026-12-20' },
    { invoiceid: 'i4', number: 'INV-3054', supplier: 'Budapest Glass Kft.', currency: 'HUF', amount: 1480000, due: '2026-12-22' },
    { invoiceid: 'i5', number: 'INV-3055', supplier: 'Contoso Logistics', currency: 'USD', amount: 6400, due: '2027-01-05' },
    { invoiceid: 'i6', number: 'INV-3056', supplier: 'Moravian Steel', currency: 'CZK', amount: 312000, due: '2027-01-08' },
    { invoiceid: 'i7', number: 'INV-3057', supplier: 'Fabrikam Paints', currency: 'EUR', amount: 3150, due: '2027-01-12' },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice', QuickFindColumns: ['number', 'supplier'] },
    columns: INVOICE_COLUMNS,
    pageSize: 5,
})
