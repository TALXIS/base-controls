import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const BOOKED = 1
export const IN_TRANSIT = 2
export const DELAYED = 3
export const DELIVERED = 4

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 105 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 125 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 100, metadata: { OptionSet: [
        { Value: BOOKED, Label: 'Booked', Color: '#0078d4' },
        { Value: IN_TRANSIT, Label: 'In transit', Color: '#8764b8' },
        { Value: DELAYED, Label: 'Delayed', Color: '#d13438' },
        { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
    ] } },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
]

const day = (offset: number) => dayjs().add(offset, 'day').format('YYYY-MM-DD')

export const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-1041', customer: 'Contoso', destination: 'Prague', carrier: 'DHL', status: IN_TRANSIT, due: day(3), weight: 420 },
    { shipmentid: 's2', reference: 'SH-1042', customer: 'Fabrikam', destination: 'Vienna', carrier: 'DB Schenker', status: DELAYED, due: day(-1), weight: 1250 },
    { shipmentid: 's3', reference: 'SH-1043', customer: 'Northwind', destination: 'Berlin', carrier: 'DHL', status: BOOKED, due: day(6), weight: 85 },
    { shipmentid: 's4', reference: 'SH-1044', customer: 'Litware', destination: 'Warsaw', carrier: 'Raben', status: DELIVERED, due: day(-6), weight: 640 },
    { shipmentid: 's5', reference: 'SH-1045', customer: 'Contoso', destination: 'Brno', carrier: 'PPL', status: BOOKED, due: day(5), weight: 32 },
    { shipmentid: 's6', reference: 'SH-1046', customer: 'Tailspin Toys', destination: 'Budapest', carrier: 'DB Schenker', status: IN_TRANSIT, due: day(2), weight: 980 },
    { shipmentid: 's7', reference: 'SH-1047', customer: 'Woodgrove Bank', destination: 'Munich', carrier: 'DHL', status: DELAYED, due: day(-2), weight: 150 },
    { shipmentid: 's8', reference: 'SH-1048', customer: 'Proseware', destination: 'Bratislava', carrier: 'Raben', status: DELIVERED, due: day(-4), weight: 2100 },
    { shipmentid: 's9', reference: 'SH-1049', customer: 'Alpine Ski', destination: 'Innsbruck', carrier: 'DB Schenker', status: IN_TRANSIT, due: day(4), weight: 760 },
    { shipmentid: 's10', reference: 'SH-1050', customer: 'Fabrikam', destination: 'Linz', carrier: 'PPL', status: BOOKED, due: day(7), weight: 54 },
    { shipmentid: 's11', reference: 'SH-1051', customer: 'Wide World', destination: 'Hamburg', carrier: 'DHL', status: DELAYED, due: day(-3), weight: 3400 },
    { shipmentid: 's12', reference: 'SH-1052', customer: 'Northwind', destination: 'Dresden', carrier: 'Raben', status: IN_TRANSIT, due: day(1), weight: 210 },
    { shipmentid: 's13', reference: 'SH-1053', customer: 'Contoso', destination: 'Ostrava', carrier: 'PPL', status: DELIVERED, due: day(-7), weight: 18 },
    { shipmentid: 's14', reference: 'SH-1054', customer: 'Litware', destination: 'Kraków', carrier: 'DB Schenker', status: BOOKED, due: day(8), weight: 1320 },
    { shipmentid: 's15', reference: 'SH-1055', customer: 'Tailspin Toys', destination: 'Graz', carrier: 'DHL', status: IN_TRANSIT, due: day(2), weight: 95 },
    { shipmentid: 's16', reference: 'SH-1056', customer: 'Proseware', destination: 'Leipzig', carrier: 'Raben', status: DELAYED, due: day(0), weight: 870 },
]

export const createShipmentsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: SHIPMENTS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment', QuickFindColumns: ['reference', 'customer', 'destination'] },
        columns: SHIPMENT_COLUMNS,
        pageSize,
    })
    //what the views may pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...SHIPMENT_COLUMNS))
    return provider
}
