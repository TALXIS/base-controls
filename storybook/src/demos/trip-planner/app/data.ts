import { DataTypes, GetDataEvent, IRetrievedData, MemoryDataProvider } from '@talxis/base-controls/data'

//the columns a pin's position is read from
export const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

//an option set, with a colour for each option
export const REGIONS = [
    { Value: 1, Label: 'Northern Europe', Color: '#4f6bed' },
    { Value: 2, Label: 'Western Europe', Color: '#038387' },
    { Value: 3, Label: 'Southern Europe', Color: '#ca5010' },
    { Value: 4, Label: 'Eastern Europe', Color: '#8764b8' },
]

export const WISHLIST = 1
export const VISITED = 2

//the trip status, another option set
export const STATUSES = [
    { Value: WISHLIST, Label: 'Wishlist', Color: '#0078d4' },
    { Value: VISITED, Label: 'Visited', Color: '#107c10' },
]

export const COLUMNS = [
    { name: 'name', displayName: 'Capital', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal },
    { name: 'population', displayName: 'Population', dataType: DataTypes.WholeNone },
    { name: 'euSince', displayName: 'EU member since', dataType: DataTypes.WholeNone },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS } },
    { name: 'status', displayName: 'Trip', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
]

//EU capitals, with latitude and longitude in decimal degrees
const CAPITALS = [
    { name: 'Amsterdam', country: 'Netherlands', lat: 52.3676, lng: 4.9041, population: 918000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Athens', country: 'Greece', lat: 37.9838, lng: 23.7275, population: 643000, euSince: 1981, region: 3, status: WISHLIST },
    { name: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405, population: 3755000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Bratislava', country: 'Slovakia', lat: 48.1486, lng: 17.1077, population: 475000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Brussels', country: 'Belgium', lat: 50.8503, lng: 4.3517, population: 1222000, euSince: 1958, region: 2, status: WISHLIST },
    { name: 'Bucharest', country: 'Romania', lat: 44.4268, lng: 26.1025, population: 1716000, euSince: 2007, region: 4, status: WISHLIST },
    { name: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402, population: 1706000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Copenhagen', country: 'Denmark', lat: 55.6761, lng: 12.5683, population: 660000, euSince: 1973, region: 1, status: WISHLIST },
    { name: 'Dublin', country: 'Ireland', lat: 53.3498, lng: -6.2603, population: 592000, euSince: 1973, region: 1, status: WISHLIST },
    { name: 'Helsinki', country: 'Finland', lat: 60.1699, lng: 24.9384, population: 674000, euSince: 1995, region: 1, status: WISHLIST },
    { name: 'Lisbon', country: 'Portugal', lat: 38.7223, lng: -9.1393, population: 545000, euSince: 1986, region: 3, status: WISHLIST },
    { name: 'Ljubljana', country: 'Slovenia', lat: 46.0569, lng: 14.5058, population: 295000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Luxembourg', country: 'Luxembourg', lat: 49.6116, lng: 6.1319, population: 134000, euSince: 1958, region: 2, status: WISHLIST },
    { name: 'Madrid', country: 'Spain', lat: 40.4168, lng: -3.7038, population: 3332000, euSince: 1986, region: 3, status: WISHLIST },
    { name: 'Nicosia', country: 'Cyprus', lat: 35.1856, lng: 33.3823, population: 330000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522, population: 2103000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378, population: 1357000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Riga', country: 'Latvia', lat: 56.9496, lng: 24.1052, population: 605000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Rome', country: 'Italy', lat: 41.9028, lng: 12.4964, population: 2748000, euSince: 1958, region: 3, status: VISITED },
    { name: 'Sofia', country: 'Bulgaria', lat: 42.6977, lng: 23.3219, population: 1236000, euSince: 2007, region: 4, status: WISHLIST },
    { name: 'Stockholm', country: 'Sweden', lat: 59.3293, lng: 18.0686, population: 984000, euSince: 1995, region: 1, status: WISHLIST },
    { name: 'Tallinn', country: 'Estonia', lat: 59.437, lng: 24.7536, population: 454000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Valletta', country: 'Malta', lat: 35.8989, lng: 14.5146, population: 6000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738, population: 2005000, euSince: 1995, region: 2, status: VISITED },
    { name: 'Vilnius', country: 'Lithuania', lat: 54.6872, lng: 25.2797, population: 588000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122, population: 1863000, euSince: 2004, region: 4, status: WISHLIST },
    { name: 'Zagreb', country: 'Croatia', lat: 45.815, lng: 15.9819, population: 767000, euSince: 2013, region: 3, status: WISHLIST },
]

//stands in for a server: each load takes a second, so the placeholder and the cover show
class CapitalsServer extends MemoryDataProvider {
    public async getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData> {
        await new Promise(resolve => setTimeout(resolve, 1000))
        return super.getDataAsync(pageNumber, pageSize, previousPageNumber, event)
    }
}

//every provider shares the rows, so a saved change outlives a remount
export const createCitiesProvider = () => new CapitalsServer({
    dataSource: CAPITALS,
    metadata: { PrimaryIdAttribute: 'name', PrimaryNameAttribute: 'name', LogicalName: 'capital', QuickFindColumns: ['name', 'country'] },
    columns: COLUMNS,
})
