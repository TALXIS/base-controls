import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const SALES_COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    ...MONTHS.map((month, index) => ({ name: month, displayName: MONTH_NAMES[index], dataType: DataTypes.Currency, visualSizeFactor: 130 })),
    { name: 'total', displayName: 'Year', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const STORES = [
    { name: 'Old Town Roastery', base: 38000 },
    { name: 'Riverside Kiosk', base: 9000 },
    { name: 'Central Station', base: 51000 },
    { name: 'Harbour Front', base: 27000 },
    { name: 'University Corner', base: 19000 },
    { name: 'Airport Gate B', base: 44000 },
]

//a summer peak and a December rush
const SEASON = [0.8, 0.78, 0.9, 0.96, 1.05, 1.15, 1.22, 1.18, 1, 0.95, 1.02, 1.3]

export const SALES = STORES.map((store, row) => {
    const months = Object.fromEntries(MONTHS.map((month, index) => [month, Math.round(store.base * SEASON[index] * (1 + ((row * 7 + index * 3) % 9 - 4) / 100))]))
    return { salesid: `m${row + 1}`, store: store.name, ...months, total: Object.values(months).reduce((sum, value) => sum + value, 0) }
})

export const createSalesProvider = () => new MemoryDataProvider({
    dataSource: SALES,
    metadata: { PrimaryIdAttribute: 'salesid', PrimaryNameAttribute: 'store', LogicalName: 'storesales' },
    columns: SALES_COLUMNS,
})
