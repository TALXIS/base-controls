import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

export const BOOKED = 1
export const IN_TRANSIT = 2
export const DELAYED = 3
export const DELIVERED = 4

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: BOOKED, Label: 'Booked', Color: '#0078d4' },
        { Value: IN_TRANSIT, Label: 'In transit', Color: '#8764b8' },
        { Value: DELAYED, Label: 'Delayed', Color: '#d13438' },
        { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
    ] } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
]

export const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-1041', customer: 'Contoso', destination: 'Prague', carrier: 'DHL', status: IN_TRANSIT, due: '2026-12-07', weight: 420 },
    { shipmentid: 's2', reference: 'SH-1042', customer: 'Fabrikam', destination: 'Vienna', carrier: 'DB Schenker', status: DELAYED, due: '2026-12-03', weight: 1250 },
    { shipmentid: 's3', reference: 'SH-1043', customer: 'Northwind', destination: 'Berlin', carrier: 'DHL', status: BOOKED, due: '2026-12-10', weight: 85 },
    { shipmentid: 's4', reference: 'SH-1044', customer: 'Litware', destination: 'Warsaw', carrier: 'Raben', status: DELIVERED, due: '2026-11-28', weight: 640 },
    { shipmentid: 's5', reference: 'SH-1045', customer: 'Contoso', destination: 'Brno', carrier: 'PPL', status: BOOKED, due: '2026-12-09', weight: 32 },
    { shipmentid: 's6', reference: 'SH-1046', customer: 'Tailspin Toys', destination: 'Budapest', carrier: 'DB Schenker', status: IN_TRANSIT, due: '2026-12-06', weight: 980 },
    { shipmentid: 's7', reference: 'SH-1047', customer: 'Woodgrove Bank', destination: 'Munich', carrier: 'DHL', status: DELAYED, due: '2026-12-02', weight: 150 },
    { shipmentid: 's8', reference: 'SH-1048', customer: 'Proseware', destination: 'Bratislava', carrier: 'Raben', status: DELIVERED, due: '2026-11-30', weight: 2100 },
]

export const createShipmentsProvider = (pageSize?: number) => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment', QuickFindColumns: ['reference', 'customer', 'destination'] },
    columns: SHIPMENT_COLUMNS,
    pageSize,
})
