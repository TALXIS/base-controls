import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const CURRENCY = '€'

const STORES = [
    { id: 's1', name: 'Amsterdam Kalverstraat', city: 'Amsterdam', manager: 'Sanne de Vries', sales: 3_400_000, lat: 52.3702, lng: 4.8913 },
    { id: 's2', name: 'Rotterdam Markthal', city: 'Rotterdam', manager: 'Daan Bakker', sales: 2_200_000, lat: 51.9200, lng: 4.4869 },
    { id: 's3', name: 'Utrecht Hoog Catharijne', city: 'Utrecht', manager: 'Lotte Jansen', sales: 2_900_000, lat: 52.0894, lng: 5.1110 },
    { id: 's4', name: 'Antwerp Meir', city: 'Antwerp', manager: 'Wout Peeters', sales: 2_500_000, lat: 51.2181, lng: 4.4085 },
    { id: 's5', name: 'Brussels Galeries', city: 'Brussels', manager: 'Elise Dubois', sales: 3_100_000, lat: 50.8476, lng: 4.3549 },
    { id: 's6', name: 'Ghent Veldstraat', city: 'Ghent', manager: 'Jens Claes', sales: 1_600_000, lat: 51.0517, lng: 3.7230 },
    { id: 's7', name: 'Cologne Schildergasse', city: 'Cologne', manager: 'Lena Fischer', sales: 3_800_000, lat: 50.9364, lng: 6.9528 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText },
            { name: 'sales', displayName: 'Sales', dataType: DataTypes.Currency, metadata: { CurrencySymbol: CURRENCY, Precision: 0 } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
