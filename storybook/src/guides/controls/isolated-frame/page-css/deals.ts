import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 90, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Won', Color: '#107c10' },
    ] } },
]

const DEALS = [
    { dealid: 'd1', name: 'CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Data migration', stage: 3, value: 31000 },
    { dealid: 'd4', name: 'Licence upgrade', stage: 2, value: 22000 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', QuickFindColumns: ['name'] }, columns: COLUMNS }),
})
