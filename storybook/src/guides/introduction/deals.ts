import { DataTypes, IColumn } from '@talxis/base-controls/data'

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', value: 4000, stage: 1 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', value: 21500, stage: 2 },
    { dealid: 'd3', name: 'Northwind: Data migration', value: 9000, stage: 3 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', value: 14000, stage: 2 },
]

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 240 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0f6cbd' },
        { Value: 3, Label: 'Won', Color: '#107c10' },
    ] } },
]
