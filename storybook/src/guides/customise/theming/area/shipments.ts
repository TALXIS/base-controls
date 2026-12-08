import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'In transit', Color: '#0f6cbd' },
    { Value: 2, Label: 'Held', Color: '#d13438' },
    { Value: 3, Label: 'Delivered', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'Arrives', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'pallets', displayName: 'Pallets', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
]

const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-2038', route: 'Hamburg → Kraków', status: 3, eta: '2026-11-28', pallets: 12 },
    { shipmentid: 's2', reference: 'SH-2041', route: 'Rotterdam → Kraków', status: 2, eta: '2026-12-08', pallets: 18 },
    { shipmentid: 's3', reference: 'SH-2044', route: 'Milan → Bologna', status: 1, eta: '2026-12-09', pallets: 7 },
    { shipmentid: 's4', reference: 'SH-2047', route: 'Antwerp → Ghent', status: 1, eta: '2026-12-11', pallets: 9 },
    { shipmentid: 's5', reference: 'SH-2050', route: 'Le Havre → Dublin', status: 1, eta: '2026-12-15', pallets: 14 },
]

export const loadShipments = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment' },
    }),
})
