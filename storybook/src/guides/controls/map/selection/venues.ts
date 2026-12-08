import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const VENUES = [
    { id: 'v1', name: 'Kongresshaus Zürich', city: 'Zürich', seats: 1200, lat: 47.3653, lng: 8.5360 },
    { id: 'v2', name: 'Messe Wien', city: 'Vienna', seats: 2500, lat: 48.2167, lng: 16.4078 },
    { id: 'v3', name: 'O2 universum', city: 'Prague', seats: 1800, lat: 50.1036, lng: 14.4936 },
    { id: 'v4', name: 'ICM München', city: 'Munich', seats: 2000, lat: 48.1366, lng: 11.6964 },
    { id: 'v5', name: 'Hungexpo', city: 'Budapest', seats: 1500, lat: 47.4927, lng: 19.1236 },
    { id: 'v6', name: 'EXPO XXI', city: 'Warsaw', seats: 1100, lat: 52.2291, lng: 20.9750 },
    { id: 'v7', name: 'CityCube Berlin', city: 'Berlin', seats: 3000, lat: 52.5032, lng: 13.2705 },
]

export const loadVenues = async () => {
    const provider = new MemoryDataProvider({
        dataSource: VENUES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'venue' },
        columns: [
            { name: 'name', displayName: 'Venue', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    })
    provider.setSelectedRecordIds(['v3'])
    return { provider }
}
