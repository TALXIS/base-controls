import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const PARCEL_COLUMNS: IColumn[] = [
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, visualSizeFactor: 115, metadata: { Precision: 1 } },
    { name: 'service', displayName: 'Service', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Express', Color: '#d13438' },
        { Value: 2, Label: 'Standard', Color: '#0078d4' },
        { Value: 3, Label: 'Economy', Color: '#605e5c' },
    ] } },
    { name: 'deliverby', displayName: 'Deliver by', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'tracking', displayName: 'Tracking no.', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const PARCELS = [
    { parcelid: 'p1', tracking: 'SHP-10482', destination: 'Berlin', customer: 'Contoso', service: 1, weight: 12.5, deliverby: inDays(1) },
    { parcelid: 'p2', tracking: 'SHP-10483', destination: 'Vienna', customer: 'Fabrikam', service: 2, weight: 4.2, deliverby: inDays(4) },
    { parcelid: 'p3', tracking: 'SHP-10484', destination: 'Prague', customer: 'Northwind Traders', service: 1, weight: 31, deliverby: inDays(1) },
    { parcelid: 'p4', tracking: 'SHP-10485', destination: 'Warsaw', customer: 'Litware', service: 3, weight: 8.7, deliverby: inDays(6) },
    { parcelid: 'p5', tracking: 'SHP-10486', destination: 'Budapest', customer: 'Tailspin Toys', service: 2, weight: 19.4, deliverby: inDays(3) },
    { parcelid: 'p6', tracking: 'SHP-10487', destination: 'Munich', customer: 'Woodgrove Bank', service: 2, weight: 2.1, deliverby: inDays(3) },
    { parcelid: 'p7', tracking: 'SHP-10488', destination: 'Zurich', customer: 'Proseware', service: 3, weight: 6.6, deliverby: inDays(7) },
]

export const createParcelsProvider = () => new MemoryDataProvider({
    dataSource: PARCELS,
    metadata: { PrimaryIdAttribute: 'parcelid', PrimaryNameAttribute: 'tracking', LogicalName: 'parcel' },
    columns: PARCEL_COLUMNS,
})
