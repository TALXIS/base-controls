import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Liverpool One', city: 'Liverpool', lat: 53.4040, lng: -2.9870 },
    { id: 's4', name: 'Sheffield Meadowhall', city: 'Sheffield', lat: 53.4140, lng: -1.4120 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
