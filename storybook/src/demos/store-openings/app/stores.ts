import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

export const OPEN = 3

//each status is drawn as a tag in its colour
export const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: OPEN, Label: 'Open', Color: '#107c10' },
]

//every column of a store, with its width in the grid
const COLUMNS: IColumn[] = [
    //the primary column, drawn as a link in the grid
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 160 },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'openingdate', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    //summed in the row pinned under the grid
    { name: 'floorarea', displayName: 'Floor area (m²)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, aggregation: { aggregationFunction: 'sum' } },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
]

//the columns the list opens with
export const VIEW_COLUMNS = [
    ...COLUMNS.filter(column => column.name !== 'seats'),
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

//the new stores of a coffee chain, with latitude and longitude in decimal degrees
export const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', country: 'France', manager: 'Camille Durand', status: 3, openingdate: '2026-04-18', floorarea: 180, seats: 46, lat: 45.7606, lng: 4.8597 },
    { storeid: 'porto', name: 'Porto Ribeira', country: 'Portugal', manager: 'Inês Costa', status: 3, openingdate: '2026-09-05', floorarea: 140, seats: 38, lat: 41.1406, lng: -8.6132 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', country: 'Poland', manager: 'Marta Nowak', status: 2, openingdate: '2026-12-12', floorarea: 210, seats: 54, lat: 50.0517, lng: 19.945 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', country: 'Belgium', manager: 'Pieter Claes', status: 2, openingdate: '2027-02-06', floorarea: 120, seats: 30, lat: 51.0545, lng: 3.7216 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', country: 'Italy', manager: 'Giulia Romano', status: 1, openingdate: '2027-04-17', floorarea: 160, seats: 42, lat: 44.4914, lng: 11.348 },
    { storeid: 'gothenburg', name: 'Gothenburg Haga', country: 'Sweden', manager: 'Erik Lindqvist', status: 1, openingdate: '2027-06-05', floorarea: 195, seats: 50, lat: 57.6985, lng: 11.9555 },
]

//each load's provider writes saved changes back into these rows
export const createStoresProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        //drawn until a view sets its own
        columns: VIEW_COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', DisplayCollectionName: 'stores', QuickFindColumns: ['name', 'manager', 'country'] },
    })
    //offers every store column to Edit columns
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}
