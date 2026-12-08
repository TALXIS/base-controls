import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Anna Novak', value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'Ben Carter', value: 22000 },
    { dealid: 'd5', name: 'Tailspin: Field service app', owner: 'Ben Carter', value: 56000 },
]

export const loadDealsOf = async (owner: string) => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS.filter(deal => deal.owner === owner),
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' },
        columns: COLUMNS,
    }),
})
