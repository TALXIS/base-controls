import { DataTypes, IColumn, IRawRecord, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const STATUSES = [
    { Value: 1, Label: 'Driving', Color: '#0078d4' },
    { Value: 2, Label: 'Unloading', Color: '#107c10' },
    { Value: 3, Label: 'Stuck in traffic', Color: '#d13438' },
]

export const getStatus = (van: IRecord) => STATUSES.find(status => status.Value === Number(van.getValue('status')))

const COLUMNS: IColumn[] = [
    { name: 'driver', displayName: 'Driver', dataType: DataTypes.SingleLineText },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
    { name: 'parcels', displayName: 'Parcels left', dataType: DataTypes.WholeNone },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const VANS: IRawRecord[] = [
    { vanid: 'v1', driver: 'Anna Novak', status: 1, parcels: 42, lat: 48.2360, lng: 16.3310 },
    { vanid: 'v2', driver: 'Hugo Weber', status: 1, parcels: 18, lat: 48.1870, lng: 16.3420 },
    { vanid: 'v3', driver: 'Lena Fischer', status: 1, parcels: 27, lat: 48.2280, lng: 16.4230 },
    { vanid: 'v4', driver: 'Jonas Becker', status: 1, parcels: 9, lat: 48.1880, lng: 16.4180 },
]

export const loadVans = async () => ({
    provider: new MemoryDataProvider({
        dataSource: VANS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'vanid', PrimaryNameAttribute: 'driver', LogicalName: 'van' },
    }),
})
