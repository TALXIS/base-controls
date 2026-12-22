import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const OFFICES = [
    { id: 'prague', name: 'Prague', address: 'Na Příkopě 12', phone: '+420 224 555 010', staff: 120, lat: 50.0855, lng: 14.4263 },
    { id: 'vienna', name: 'Vienna', address: 'Kärntner Straße 8', phone: '+43 1 555 0142', staff: 45, lat: 48.2060, lng: 16.3713 },
    { id: 'berlin', name: 'Berlin', address: 'Friedrichstraße 90', phone: '+49 30 555 0177', staff: 80, lat: 52.5180, lng: 13.3890 },
    { id: 'warsaw', name: 'Warsaw', address: 'Nowy Świat 21', phone: '+48 22 555 01 30', staff: 60, lat: 52.2330, lng: 21.0190 },
    { id: 'budapest', name: 'Budapest', address: 'Váci utca 34', phone: '+36 1 555 0118', staff: 25, lat: 47.4920, lng: 19.0530 },
    { id: 'munich', name: 'Munich', address: 'Sendlinger Straße 5', phone: '+49 89 555 0156', staff: 35, lat: 48.1360, lng: 11.5700 },
    { id: 'krakow', name: 'Kraków', address: 'Floriańska 17', phone: '+48 12 555 01 44', staff: 30, lat: 50.0640, lng: 19.9400 },
]

export const loadOffices = async () => ({
    provider: new MemoryDataProvider({
        dataSource: OFFICES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office' },
        columns: [
            { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'address', displayName: 'Address', dataType: DataTypes.SingleLineText },
            { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLineText },
            { name: 'staff', displayName: 'People', dataType: DataTypes.WholeNone },
            //hidden columns stay out of the popup
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
