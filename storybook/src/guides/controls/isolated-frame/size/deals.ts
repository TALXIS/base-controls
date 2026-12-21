import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const WON = 3

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: WON, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', stage: WON, value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', stage: 2, value: 22000 },
    { dealid: 'd5', name: 'Tailspin: Field service app', stage: WON, value: 56000 },
    { dealid: 'd6', name: 'Woodgrove: Branch kiosks', stage: 1, value: 9800 },
    { dealid: 'd7', name: 'Adatum: Warehouse scanners', stage: WON, value: 17400 },
    { dealid: 'd8', name: 'Proseware: Partner portal', stage: WON, value: 26500 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' }, columns: COLUMNS }),
})
