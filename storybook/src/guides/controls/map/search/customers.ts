import dayjs from 'dayjs'
import { IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, IDataProvider, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

const daysFromNow = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Customer', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
    { name: 'manager', displayName: 'Account manager', dataType: DataTypes.SingleLineText },
    { name: 'ends', displayName: 'Contract ends', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const CUSTOMERS = [
    { id: 'c1', name: 'Contoso', city: 'Prague', manager: 'Anna Novak', ends: daysFromNow(20), lat: 50.0755, lng: 14.4378 },
    { id: 'c2', name: 'Fabrikam', city: 'Vienna', manager: 'Anna Novak', ends: daysFromNow(210), lat: 48.2082, lng: 16.3738 },
    { id: 'c3', name: 'Northwind', city: 'Berlin', manager: 'Hugo Weber', ends: daysFromNow(35), lat: 52.5200, lng: 13.4050 },
    { id: 'c4', name: 'Litware', city: 'Hamburg', manager: 'Hugo Weber', ends: daysFromNow(300), lat: 53.5511, lng: 9.9937 },
    { id: 'c5', name: 'Tailspin Toys', city: 'Brno', manager: 'Anna Novak', ends: daysFromNow(48), lat: 49.1951, lng: 16.6068 },
    { id: 'c6', name: 'Woodgrove Bank', city: 'Frankfurt', manager: 'Lena Fischer', ends: daysFromNow(12), lat: 50.1109, lng: 8.6821 },
    { id: 'c7', name: 'Proseware', city: 'Warsaw', manager: 'Lena Fischer', ends: daysFromNow(150), lat: 52.2297, lng: 21.0122 },
    { id: 'c8', name: 'Alpine Ski House', city: 'Innsbruck', manager: 'Anna Novak', ends: daysFromNow(400), lat: 47.2692, lng: 11.4041 },
    { id: 'c9', name: 'Adventure Works', city: 'Bratislava', manager: 'Anna Novak', ends: daysFromNow(27), lat: 48.1486, lng: 17.1077 },
    { id: 'c10', name: 'Wide World Importers', city: 'Rotterdam', manager: 'Lena Fischer', ends: daysFromNow(55), lat: 51.9244, lng: 4.4777 },
    { id: 'c11', name: 'Wingtip Toys', city: 'Kraków', manager: 'Hugo Weber', ends: daysFromNow(180), lat: 50.0647, lng: 19.9450 },
    { id: 'c12', name: 'Trey Research', city: 'Zurich', manager: 'Lena Fischer', ends: daysFromNow(260), lat: 47.3769, lng: 8.5417 },
]

const createProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: CUSTOMERS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'customer', QuickFindColumns: ['name', 'city', 'manager'] },
    })
    //what the views pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

const getView = async (viewId: string, provider: IDataProvider) => {
    if (viewId === 'ending') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'ends', conditionOperator: Operators.OnOrBefore.Value, value: daysFromNow(60) }] })
    }
    return { columns: COLUMNS }
}

export const loadCustomers = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createProvider(),
    getViews: async () => [{ id: 'all', name: 'All customers', default: true }, { id: 'ending', name: 'Contract ends soon' }],
    getView,
})
