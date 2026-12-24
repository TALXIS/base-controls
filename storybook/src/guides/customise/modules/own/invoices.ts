import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'invoice', displayName: 'Invoice', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'paidon', displayName: 'Paid on', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 120 },
]

const daysAgo = (days: number) => dayjs().subtract(days, 'day').format('YYYY-MM-DD')

const INVOICES = [
    { id: 'i1', invoice: 'INV-771 Contoso', amount: 4820, paidon: daysAgo(4) },
    { id: 'i2', invoice: 'INV-772 Fabrikam', amount: 12350, paidon: null },
    { id: 'i3', invoice: 'INV-773 Litware', amount: 2190, paidon: null },
    { id: 'i4', invoice: 'INV-774 Northwind', amount: 7400, paidon: daysAgo(1) },
    { id: 'i5', invoice: 'INV-775 Proseware', amount: 960, paidon: null },
]

export const isPaid = (invoice: IRecord) => !!invoice.getValue('paidon')

export const loadInvoices = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'invoice', LogicalName: 'invoice' },
    }),
})
