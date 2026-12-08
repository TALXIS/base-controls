import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DAYS = [['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat']]

export const ROTA_DAYS = DAYS.map(([name]) => name)

export const ROTA_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Barista', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    ...DAYS.map(([name, displayName]) => ({ name, displayName: `${displayName} (h)`, dataType: DataTypes.WholeNone, visualSizeFactor: 90, metadata: { MinValue: 0, MaxValue: 12 } })),
]

export const ROTA = [
    { rotaid: 'w1', name: 'Anna Novak', mon: 8, tue: null, wed: null, thu: null, fri: null, sat: null },
    { rotaid: 'w2', name: 'Ben Carter', mon: 6, tue: 6, wed: 8, thu: null, fri: null, sat: null },
    { rotaid: 'w3', name: 'Chloé Martin', mon: 4, tue: 5, wed: 3, thu: null, fri: null, sat: null },
    { rotaid: 'w4', name: 'David Kim', mon: null, tue: null, wed: null, thu: null, fri: null, sat: 8 },
    { rotaid: 'w5', name: 'Eva Svobodová', mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: null },
]

export const createRotaProvider = () => new MemoryDataProvider({
    dataSource: ROTA,
    metadata: { PrimaryIdAttribute: 'rotaid', PrimaryNameAttribute: 'name', LogicalName: 'shift' },
    columns: ROTA_COLUMNS,
})
