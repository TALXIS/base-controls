import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', stage: 3, value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', stage: 2, value: 22000 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' }, columns: COLUMNS }),
})
