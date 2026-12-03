import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IFormatting, MemoryDataProvider, Operators, Type } from '@talxis/client-libraries'

//column, view and option names are data, so they are translated here
const STATUSES = [
    { Value: 1, Label: 'Plánováno', Color: '#8764b8' },
    { Value: 2, Label: 'Ve výstavbě', Color: '#ca5010' },
    { Value: 3, Label: 'Otevřeno', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Prodejna', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'city', displayName: 'Město', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Stav', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'openingdate', displayName: 'Datum otevření', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    { name: 'floorarea', displayName: 'Plocha (m²)', dataType: DataTypes.Decimal, metadata: { Precision: 1 }, visualSizeFactor: 110 },
]

const STORES = [
    { storeid: 'praha', name: 'Praha Vinohrady', city: 'Praha', status: 3, openingdate: '2026-03-14', floorarea: 182.5 },
    { storeid: 'brno', name: 'Brno Zelný trh', city: 'Brno', status: 3, openingdate: '2026-06-20', floorarea: 146 },
    { storeid: 'olomouc', name: 'Olomouc Horní náměstí', city: 'Olomouc', status: 2, openingdate: '2026-12-12', floorarea: 120.5 },
    { storeid: 'plzen', name: 'Plzeň Republiky', city: 'Plzeň', status: 2, openingdate: '2027-02-06', floorarea: 135 },
    { storeid: 'liberec', name: 'Liberec Šaldovo náměstí', city: 'Liberec', status: 1, openingdate: '2027-04-24', floorarea: 98.5 },
    { storeid: 'ostrava', name: 'Ostrava Stodolní', city: 'Ostrava', status: 1, openingdate: '2027-06-05', floorarea: 160 },
    { storeid: 'budejovice', name: 'České Budějovice Lannova', city: 'České Budějovice', status: 1, openingdate: '2027-09-18', floorarea: 112 },
]

export const loadStores = async (formatting: IFormatting): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'city'] },
        pageSize: 5,
        formatting,
    }),
    getViews: async () => [{ id: 'all', name: 'Všechny prodejny' }, { id: 'notopen', name: 'Dosud neotevřené' }],
    getView: async (viewId, provider) => {
        if (viewId === 'notopen') {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: '3' }] })
        }
        return { columns: COLUMNS }
    },
})
