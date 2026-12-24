import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const SALES_COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    ...MONTHS.map((month, index) => ({ name: month, displayName: MONTH_NAMES[index], dataType: DataTypes.Currency, visualSizeFactor: 125, metadata: { Precision: 0 } })),
    { name: 'total', displayName: 'Year', dataType: DataTypes.Currency, visualSizeFactor: 130, metadata: { Precision: 0 } },
    { name: 'target', displayName: 'Target', dataType: DataTypes.TwoOptions, visualSizeFactor: 100, metadata: { OptionSet: [
        { Value: 0, Label: 'Missed', Color: '#d13438' },
        { Value: 1, Label: 'Reached', Color: '#107c10' },
    ] } },
]

const STORES = [
    { name: 'Old Town Roastery', base: 38000, target: 450000 },
    { name: 'Riverside Kiosk', base: 9000, target: 120000 },
    { name: 'Central Station', base: 51000, target: 600000 },
    { name: 'Harbour Front', base: 27000, target: 320000 },
    { name: 'University Corner', base: 19000, target: 240000 },
    { name: 'Airport Gate B', base: 44000, target: 540000 },
    { name: 'Castle Square', base: 33000, target: 400000 },
    { name: 'Library Lane', base: 12000, target: 150000 },
    { name: 'Exhibition Hall', base: 25000, target: 310000 },
    { name: 'Market Street', base: 29500, target: 350000 },
]

//a summer peak and a December rush
const SEASON = [0.8, 0.78, 0.9, 0.96, 1.05, 1.15, 1.22, 1.18, 1, 0.95, 1.02, 1.3]

const SALES = STORES.map((store, row) => {
    const months = Object.fromEntries(MONTHS.map((month, index) => [month, Math.round(store.base * SEASON[index] * (1 + ((row * 7 + index * 3) % 9 - 4) / 100))]))
    const total = Object.values(months).reduce((sum, value) => sum + value, 0)
    return { salesid: `m${row + 1}`, store: store.name, ...months, total, target: total >= store.target }
})

export const createSalesProvider = () => new MemoryDataProvider({
    dataSource: SALES,
    metadata: { PrimaryIdAttribute: 'salesid', PrimaryNameAttribute: 'store', LogicalName: 'storesales' },
    columns: SALES_COLUMNS,
})
