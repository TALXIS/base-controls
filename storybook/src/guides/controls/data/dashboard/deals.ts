import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const REGIONS = ['Central Europe', 'Nordics', 'Iberia', 'Benelux']
const OWNERS = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim', 'Eva Svobodová']
const PRODUCTS = ['Licences', 'Support plan', 'Training']
const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove Bank', 'Proseware', 'Alpine Ski House', 'Adventure Works', 'Wide World Importers']

const DEALS = Array.from({ length: 60 }, (_, index) => ({
    dealid: `d${index + 1}`,
    customer: CUSTOMERS[(index * 7) % CUSTOMERS.length],
    region: REGIONS[Math.floor((index % 10) ** 2 / 26)],
    owner: OWNERS[(index + Math.floor(index / 7)) % OWNERS.length],
    product: PRODUCTS[Math.floor((index * 5 % 12) / 5)],
    value: 2500 + (index * 4177) % 23000,
}))

export const GROUPINGS = [
    { key: 'region', text: 'Region' },
    { key: 'owner', text: 'Salesperson' },
    { key: 'product', text: 'Product' },
]

/** The columns of the deals, grouped by one of them, with the values of each group added up. */
export const getColumns = (groupBy: string): IColumn[] => [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
    ...GROUPINGS.map(({ key, text }): IColumn => ({ name: key, displayName: text, dataType: DataTypes.SingleLineText, grouping: { isGrouped: key === groupBy } })),
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, metadata: { Precision: 0 }, aggregation: { aggregationFunction: 'sum' } },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: getColumns('region'),
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'customer', LogicalName: 'deal' },
        sorting: [{ name: 'value', sortDirection: 1 }],
    }),
})
