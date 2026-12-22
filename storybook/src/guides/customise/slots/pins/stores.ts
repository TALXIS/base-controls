import { IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

export const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: 3, Label: 'Open', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'openingdate', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 120 },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', manager: 'Camille Durand', status: 3, openingdate: '2026-04-18', lat: 45.7606, lng: 4.8597 },
    { storeid: 'porto', name: 'Porto Ribeira', manager: 'Inês Costa', status: 3, openingdate: '2026-09-05', lat: 41.1406, lng: -8.6132 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', manager: 'Marta Nowak', status: 2, openingdate: '2026-12-12', lat: 50.0517, lng: 19.945 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', manager: 'Pieter Claes', status: 2, openingdate: '2027-02-06', lat: 51.0545, lng: 3.7216 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', manager: 'Giulia Romano', status: 1, openingdate: '2027-04-24', lat: 44.4914, lng: 11.348 },
    { storeid: 'gothenburg', name: 'Gothenburg Haga', manager: 'Erik Lindqvist', status: 1, openingdate: '2027-06-05', lat: 57.6985, lng: 11.9555 },
    { storeid: 'dublin', name: 'Dublin Portobello', manager: 'Aoife Byrne', status: 1, openingdate: '2027-07-31', lat: 53.3302, lng: -6.2654 },
]

export const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager'] },
    }),
    getViews: async () => [
        { id: 'all', name: 'All stores' },
        { id: 'open', name: 'Open' },
        { id: 'coming', name: 'Coming soon' },
    ],
    getView: async (viewId, provider) => {
        if (viewId !== 'all') {
            const conditionOperator = viewId === 'open' ? Operators.Equal.Value : Operators.DoesNotEqual.Value
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator, value: '3' }] })
        }
        return { columns: COLUMNS }
    },
})
