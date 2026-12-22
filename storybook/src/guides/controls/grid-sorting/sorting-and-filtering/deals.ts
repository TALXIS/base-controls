import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
]

const DEALS = [
    { dealid: 'd1', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, closedate: inDays(3) },
    { dealid: 'd2', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, closedate: inDays(31) },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, closedate: inDays(67) },
    { dealid: 'd4', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, closedate: inDays(4) },
    { dealid: 'd5', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, closedate: inDays(-12) },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 26000, closedate: inDays(-28) },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, closedate: inDays(5) },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, closedate: inDays(80) },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
