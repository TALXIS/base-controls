import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']

const SALES_COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    ...MONTHS.map(month => ({ name: month.toLowerCase(), displayName: month, dataType: DataTypes.Currency, visualSizeFactor: 110, metadata: { Precision: 0 } })),
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const SALES = [
    { salesid: 'm1', store: 'Old Town Roastery', manager: 'Anna Novak', jan: 30400, feb: 29600, mar: 34200, apr: 36500, may: 39900, jun: 43700 },
    { salesid: 'm2', store: 'Riverside Kiosk', manager: 'Hugo Weber', jan: 7200, feb: 7000, mar: 8100, apr: 8600, may: 9500, jun: 10400 },
    { salesid: 'm3', store: 'Central Station', manager: 'Lena Fischer', jan: 40800, feb: 39800, mar: 45900, apr: 49000, may: 53600, jun: 58700 },
    { salesid: 'm4', store: 'Harbour Front', manager: 'Jonas Becker', jan: 21600, feb: 21100, mar: 24300, apr: 25900, may: 28400, jun: 31100 },
    { salesid: 'm5', store: 'University Corner', manager: 'Eva Svobodová', jan: 15200, feb: 14800, mar: 17100, apr: 18200, may: 20000, jun: 21900 },
    { salesid: 'm6', store: 'Airport Gate B', manager: 'Paul Wagner', jan: 35200, feb: 34300, mar: 39600, apr: 42200, may: 46200, jun: 50600 },
]

export const createSalesProvider = () => new MemoryDataProvider({
    dataSource: SALES,
    metadata: { PrimaryIdAttribute: 'salesid', PrimaryNameAttribute: 'store', LogicalName: 'storesales' },
    columns: SALES_COLUMNS,
})
