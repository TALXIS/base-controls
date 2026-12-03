import { DataTypes, MemoryDataProvider } from '@talxis/client-libraries'

const CITIES = [
    { id: 'prague', name: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378 },
    { id: 'vienna', name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738 },
    { id: 'berlin', name: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405 },
    { id: 'warsaw', name: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122 },
    { id: 'budapest', name: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402 },
    { id: 'bratislava', name: 'Bratislava', country: 'Slovakia', lat: 48.1486, lng: 17.1077 },
]

export const loadCities = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CITIES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'city' },
        columns: [
            { name: 'name', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
            //hidden: loaded for the pins, left out of the popup
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
