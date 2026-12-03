import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IFormatting, MemoryDataProvider } from '@talxis/client-libraries'
import { ILanguage } from './languages'

const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', manager: 'Camille Durand', openingdate: '2026-04-18', seats: 46 },
    { storeid: 'porto', name: 'Porto Ribeira', manager: 'Inês Costa', openingdate: '2026-09-05', seats: 38 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', manager: 'Marta Nowak', openingdate: '2026-12-12', seats: 54 },
    { storeid: 'gothenburg', name: 'Gothenburg Haga', manager: 'Erik Lindqvist', openingdate: '2027-02-06', seats: 50 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', manager: 'Giulia Romano', openingdate: '2027-04-24', seats: 42 },
    { storeid: 'dublin', name: 'Dublin Portobello', manager: 'Aoife Byrne', openingdate: '2027-07-31', seats: 40 },
]

export const loadStores = async (language: ILanguage, formatting: IFormatting): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: [
            { name: 'name', displayName: language.columnNames.name, dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
            { name: 'manager', displayName: language.columnNames.manager, dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
            { name: 'openingdate', displayName: language.columnNames.openingdate, dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
            { name: 'seats', displayName: language.columnNames.seats, dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
        ],
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager'] },
        pageSize: 4,
        formatting,
    }),
})
