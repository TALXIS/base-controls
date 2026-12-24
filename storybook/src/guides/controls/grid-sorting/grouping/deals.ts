import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Adventure Works']
const PROJECTS = ['CRM rollout', 'Support renewal', 'Data migration', 'Licence upgrade', 'Staff training']
const OWNERS = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim', 'Eva Horák']

//the columns say what is grouped and what is added up
const DEAL_COLUMNS: IColumn[] = [
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 190, grouping: { isGrouped: true } },
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 220 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 190, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 150, aggregation: { aggregationFunction: 'sum' } },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

//every account manager has a deal with every customer
const DEALS = OWNERS.flatMap((owner, ownerIndex) => CUSTOMERS.map((customer, index) => ({
    dealid: `d${ownerIndex}-${index}`,
    name: `${customer}: ${PROJECTS[(ownerIndex + index) % PROJECTS.length]}`,
    owner,
    stage: 1 + (ownerIndex * 3 + index) % 4,
    value: 4000 + (ownerIndex * 7 + index * 5) % 11 * 3500,
    closedate: dayjs().add((ownerIndex * 13 + index * 9) % 90, 'day').format('YYYY-MM-DD'),
})))

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
