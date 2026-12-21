import { createMemoryRecord, IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: 3, Label: 'Open', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 160 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'openingdate', displayName: 'Opens', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 100 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 70 },
]

const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', manager: 'Camille Durand', status: 3, openingdate: '2026-04-18', seats: 46 },
    { storeid: 'porto', name: 'Porto Ribeira', manager: 'Inês Costa', status: 3, openingdate: '2026-09-05', seats: 38 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', manager: 'Marta Nowak', status: 2, openingdate: '2026-12-12', seats: 54 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', manager: 'Pieter Claes', status: 2, openingdate: '2027-02-06', seats: 30 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', manager: 'Giulia Romano', status: 1, openingdate: '2027-04-24', seats: 42 },
    { storeid: 'dublin', name: 'Dublin Portobello', manager: 'Aoife Byrne', status: 1, openingdate: '2027-07-31', seats: 40 },
]

export const loadStores = async (): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager'] },
    })
    provider.setSelectedRecordIds(['krakow'])
    return { provider }
}

export const krakow = createMemoryRecord({
    columns: [
        ...COLUMNS,
        { name: 'drivethrough', displayName: 'Drive-through', dataType: DataTypes.TwoOptions },
    ],
    data: { ...STORES[2], drivethrough: true },
    metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name' },
})
