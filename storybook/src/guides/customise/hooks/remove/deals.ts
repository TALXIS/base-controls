import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/client-libraries'

export const WON = 4
export const LOST = 5

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    { Value: WON, Label: 'Won', Color: '#107c10' },
    { Value: LOST, Label: 'Lost', Color: '#a4262c' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES }, visualSizeFactor: 120 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.Decimal, metadata: { Precision: 1 }, visualSizeFactor: 110 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 42000, discount: 5, closedate: inDays(-6) },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: WON, value: 12500, discount: 0, closedate: inDays(-20) },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 2, value: 28000, discount: 10, closedate: inDays(12) },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: LOST, value: 9000, discount: 15, closedate: inDays(-35) },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding package', owner: 'Anna Novak', stage: 1, value: 16500, discount: 0, closedate: inDays(-2) },
    { dealid: 'd6', name: 'Woodgrove Bank: CRM rollout', owner: 'Ben Carter', stage: 3, value: 61000, discount: 7.5, closedate: inDays(25) },
]

export const isClosed = (deal: IRecord) => [WON, LOST].includes(Number(deal.getValue('stage')))

export const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    }),
})
