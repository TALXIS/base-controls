import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const DONE = 3

export const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'On site', Color: '#c19c00' },
    { Value: 3, Label: 'Done', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'time', displayName: 'Time', dataType: DataTypes.SingleLineText, visualSizeFactor: 80 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: STATUSES } },
    { name: 'technician', displayName: 'Technician', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const VISITS = [
    { visitid: 'v1', customer: 'Contoso', time: '08:00', status: 3, technician: 'Petr Svoboda', lat: 50.1029, lng: 14.3912 },
    { visitid: 'v2', customer: 'Fabrikam', time: '09:30', status: 2, technician: 'Petr Svoboda', lat: 50.0874, lng: 14.4213 },
    { visitid: 'v3', customer: 'Northwind', time: '10:00', status: 2, technician: 'Jana Horak', lat: 50.0755, lng: 14.4531 },
    { visitid: 'v4', customer: 'Litware', time: '11:15', status: 1, technician: 'Petr Svoboda', lat: 50.0614, lng: 14.4097 },
    { visitid: 'v5', customer: 'Proseware', time: '13:00', status: 1, technician: 'Jana Horak', lat: 50.0986, lng: 14.4562 },
    { visitid: 'v6', customer: 'Tailspin Toys', time: '14:30', status: 1, technician: 'Jana Horak', lat: 50.0528, lng: 14.4402 },
    { visitid: 'v7', customer: 'Woodgrove Bank', time: '15:45', status: 1, technician: 'Petr Svoboda', lat: 50.0701, lng: 14.3795 },
]

export const loadVisits = async () => ({
    provider: new MemoryDataProvider({
        dataSource: VISITS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'visitid', PrimaryNameAttribute: 'customer', LogicalName: 'visit' },
    }),
})
