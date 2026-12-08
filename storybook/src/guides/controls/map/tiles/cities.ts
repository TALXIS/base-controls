import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const CITIES = [
    { id: 'oslo', name: 'Oslo', country: 'Norway', lat: 59.9139, lng: 10.7522 },
    { id: 'stockholm', name: 'Stockholm', country: 'Sweden', lat: 59.3293, lng: 18.0686 },
    { id: 'copenhagen', name: 'Copenhagen', country: 'Denmark', lat: 55.6761, lng: 12.5683 },
    { id: 'helsinki', name: 'Helsinki', country: 'Finland', lat: 60.1699, lng: 24.9384 },
    { id: 'tallinn', name: 'Tallinn', country: 'Estonia', lat: 59.437, lng: 24.7536 },
    { id: 'riga', name: 'Riga', country: 'Latvia', lat: 56.9496, lng: 24.1052 },
]

export const loadCities = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CITIES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'city' },
        columns: [
            { name: 'name', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
