import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const REGIONS = [
    { Value: 1, Label: 'Central', Color: '#0078d4' },
    { Value: 2, Label: 'West', Color: '#8764b8' },
    { Value: 3, Label: 'North', Color: '#038387' },
]

const OFFICES = [
    { id: 'prague', name: 'Prague office', city: 'Prague', region: 1, staff: 120, lat: 50.0755, lng: 14.4378 },
    { id: 'vienna', name: 'Vienna office', city: 'Vienna', region: 1, staff: 45, lat: 48.2082, lng: 16.3738 },
    { id: 'warsaw', name: 'Warsaw office', city: 'Warsaw', region: 1, staff: 60, lat: 52.2297, lng: 21.0122 },
    { id: 'munich', name: 'Munich office', city: 'Munich', region: 1, staff: 35, lat: 48.1351, lng: 11.5820 },
    { id: 'paris', name: 'Paris office', city: 'Paris', region: 2, staff: 80, lat: 48.8566, lng: 2.3522 },
    { id: 'amsterdam', name: 'Amsterdam office', city: 'Amsterdam', region: 2, staff: 40, lat: 52.3676, lng: 4.9041 },
    { id: 'madrid', name: 'Madrid office', city: 'Madrid', region: 2, staff: 30, lat: 40.4168, lng: -3.7038 },
    { id: 'stockholm', name: 'Stockholm office', city: 'Stockholm', region: 3, staff: 25, lat: 59.3293, lng: 18.0686 },
    { id: 'oslo', name: 'Oslo office', city: 'Oslo', region: 3, staff: 15, lat: 59.9139, lng: 10.7522 },
    { id: 'copenhagen', name: 'Copenhagen office', city: 'Copenhagen', region: 3, staff: 20, lat: 55.6761, lng: 12.5683 },
]

export const OFFICE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS } },
    { name: 'staff', displayName: 'Staff', dataType: DataTypes.WholeNone },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

export const createOfficesProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: OFFICES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office', QuickFindColumns: ['name', 'city'] },
        columns: OFFICE_COLUMNS,
    })
    provider.hooks.availableColumns.add(columns => columns.push(...OFFICE_COLUMNS))
    return provider
}
