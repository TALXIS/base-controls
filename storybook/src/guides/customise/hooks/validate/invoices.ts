import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'invoice', displayName: 'Invoice', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.Decimal, metadata: { Precision: 0 }, visualSizeFactor: 120 },
    { name: 'issued', displayName: 'Issued', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const INVOICES = [
    { id: 'i1', invoice: 'INV-1041', customer: 'Alpine Outfitters', issued: daysAgo(12), amount: 4820, discount: 5 },
    { id: 'i2', invoice: 'INV-1042', customer: 'Baltic Coffee Roasters', issued: daysAgo(9), amount: 1260, discount: 0 },
    { id: 'i3', invoice: 'INV-1043', customer: 'Danube Print House', issued: daysAgo(6), amount: 7340, discount: 25 },
    { id: 'i4', invoice: 'INV-1044', customer: 'Moravia Bikes', issued: daysAgo(3), amount: 2190, discount: 10 },
    { id: 'i5', invoice: 'INV-1045', customer: 'Tatra Ceramics', issued: daysAgo(1), amount: 3580, discount: 0 },
]

export const loadInvoices = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'invoice', LogicalName: 'invoice' },
    }),
})
