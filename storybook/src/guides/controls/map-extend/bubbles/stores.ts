import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', sales: 4.2, lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', sales: 2.6, lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Birmingham Bullring', city: 'Birmingham', sales: 3.8, lat: 52.4776, lng: -1.8946 },
    { id: 's4', name: 'Bristol Cabot Circus', city: 'Bristol', sales: 2.1, lat: 51.4585, lng: -2.5843 },
    { id: 's5', name: 'Glasgow Buchanan', city: 'Glasgow', sales: 1.4, lat: 55.8628, lng: -4.2518 },
    { id: 's6', name: 'London Covent Garden', city: 'London', sales: 7.9, lat: 51.5117, lng: -0.1240 },
    { id: 's7', name: 'Cardiff St David\'s', city: 'Cardiff', sales: 1.1, lat: 51.4797, lng: -3.1745 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'sales', displayName: 'Sales this year (£m)', dataType: DataTypes.Decimal },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
