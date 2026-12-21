import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'In transit', Color: '#0f6cbd' },
    { Value: 2, Label: 'Delayed', Color: '#d13438' },
    { Value: 3, Label: 'Delivered', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'Arrives', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-2038', route: 'Hamburg → Kraków', status: 3, eta: '2026-11-28' },
    { shipmentid: 's2', reference: 'SH-2041', route: 'Rotterdam → Kraków', status: 2, eta: '2026-12-08' },
    { shipmentid: 's3', reference: 'SH-2044', route: 'Milan → Bologna', status: 1, eta: '2026-12-09' },
    { shipmentid: 's4', reference: 'SH-2047', route: 'Antwerp → Ghent', status: 1, eta: '2026-12-11' },
    { shipmentid: 's5', reference: 'SH-2049', route: 'Bremen → Gothenburg', status: 2, eta: '2026-12-12' },
    { shipmentid: 's6', reference: 'SH-2050', route: 'Le Havre → Dublin', status: 3, eta: '2026-12-02' },
]

export const loadShipments = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment' },
    }),
    getViews: async () => [
        { id: 'all', name: 'All shipments' },
        { id: '1', name: 'On the way' },
        { id: '2', name: 'Running late' },
        { id: '3', name: 'Arrived' },
    ],
    getView: async (viewId, provider) => {
        if (viewId !== 'all') {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: viewId }] })
        }
        return { columns: COLUMNS }
    },
})
