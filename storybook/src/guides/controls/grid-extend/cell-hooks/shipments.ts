import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'tracking', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'DHL', Color: '#c19c00' },
        { Value: 2, Label: 'UPS', Color: '#8e562e' },
        { Value: 3, Label: 'FedEx', Color: '#5c2e91' },
    ] } },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, visualSizeFactor: 110, metadata: { Precision: 1 } },
    { name: 'shipped', displayName: 'Shipped', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'In transit', Color: '#0078d4' },
        { Value: 2, Label: 'Delivered', Color: '#107c10' },
        { Value: 3, Label: 'Delayed', Color: '#d13438' },
    ] } },
]

export const SHIPMENTS = [
    { shipmentid: 's1', tracking: 'SHP-10482', destination: 'Berlin', carrier: 1, weight: 12.5, shipped: '2026-12-01', status: 1 },
    { shipmentid: 's2', tracking: 'SHP-10483', destination: 'Vienna', carrier: 2, weight: 4.2, shipped: '2026-11-28', status: 2 },
    { shipmentid: 's3', tracking: 'SHP-10484', destination: 'Prague', carrier: 1, weight: 31, shipped: '2026-11-29', status: 3 },
    { shipmentid: 's4', tracking: 'SHP-10485', destination: 'Warsaw', carrier: 3, weight: 8.7, shipped: '2026-12-02', status: 1 },
    { shipmentid: 's5', tracking: 'SHP-10486', destination: 'Budapest', carrier: 2, weight: 19.4, shipped: '2026-11-26', status: 2 },
    { shipmentid: 's6', tracking: 'SHP-10487', destination: 'Munich', carrier: 3, weight: 2.1, shipped: '2026-12-03', status: 1 },
    { shipmentid: 's7', tracking: 'SHP-10488', destination: 'Bratislava', carrier: 1, weight: 15.8, shipped: '2026-11-30', status: 3 },
    { shipmentid: 's8', tracking: 'SHP-10489', destination: 'Zurich', carrier: 2, weight: 6.6, shipped: '2026-12-02', status: 1 },
]

export const createShipmentsProvider = () => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'tracking', LogicalName: 'shipment' },
    columns: SHIPMENT_COLUMNS,
})
