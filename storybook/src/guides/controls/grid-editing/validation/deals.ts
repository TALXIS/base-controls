import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/frontend/data'

export const WON = 4
export const LOST = 5

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: WON, Label: 'Won', Color: '#107c10' },
        { Value: LOST, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: inDays(4) },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: inDays(24) },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 3, value: 31000, probability: 80, closedate: inDays(9) },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: WON, value: 22000, probability: 100, closedate: inDays(-12) },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: inDays(17) },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: LOST, value: 56000, probability: 0, closedate: inDays(-28) },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 1, value: 41000, probability: 20, closedate: inDays(60) },
]

//stands in for your API
class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 800))
        return super.onRecordSave(record)
    }
}

export const createDealsProvider = () => new DealsProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
