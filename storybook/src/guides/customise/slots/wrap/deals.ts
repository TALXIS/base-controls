import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/client-libraries'

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    { Value: 4, Label: 'Won', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES }, visualSizeFactor: 120 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 }, visualSizeFactor: 180 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 42000, probability: 70 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45 },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 28000, probability: 20 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 9000, probability: 100 },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding package', owner: 'Anna Novak', stage: 2, value: 16500, probability: 40 },
    { dealid: 'd6', name: 'Woodgrove Bank: CRM rollout', owner: 'Ben Carter', stage: 3, value: 61000, probability: 80 },
]

export const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    }),
})
