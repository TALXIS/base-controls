import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    { Value: 4, Label: 'Won', Color: '#107c10' },
    { Value: 5, Label: 'Lost', Color: '#a4262c' },
]

//what grouping and totals may offer for each column
const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, metadata: { CanBeGrouped: true }, visualSizeFactor: 150 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES, CanBeGrouped: true }, visualSizeFactor: 120 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, metadata: { SupportedAggregations: ['sum', 'avg', 'max', 'min'] }, visualSizeFactor: 130 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 42000, closedate: '2027-01-15' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 4, value: 12500, closedate: '2026-11-13' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 2, value: 28000, closedate: '2027-02-20' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 5, value: 9000, closedate: '2026-10-29' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding package', owner: 'Anna Novak', stage: 1, value: 16500, closedate: '2027-03-05' },
    { dealid: 'd6', name: 'Woodgrove Bank: CRM rollout', owner: 'Ben Carter', stage: 3, value: 61000, closedate: '2027-01-28' },
    { dealid: 'd7', name: 'Proseware: Support renewal', owner: 'Chloé Martin', stage: 4, value: 14000, closedate: '2026-11-30' },
]

export const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    }),
})
