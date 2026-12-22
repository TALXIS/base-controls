import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'probability', displayName: 'Probability', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', value: 48000, probability: 70, closedate: inDays(4) },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', value: 12500, probability: 45, closedate: inDays(24) },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', value: 31000, probability: 20, closedate: inDays(67) },
    { dealid: 'd4', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', value: 9500, probability: 50, closedate: inDays(17) },
    { dealid: 'd5', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', value: 41000, probability: 85, closedate: inDays(8) },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'David Kim', value: 56000, probability: null, closedate: null },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
