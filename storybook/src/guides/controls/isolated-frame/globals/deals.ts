import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 140 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
]

const DEALS = [
    { dealid: 'd1', name: 'CRM rollout', owner: 'Anna Novak', value: 48000 },
    { dealid: 'd2', name: 'Support renewal', owner: 'Ben Carter', value: 12500 },
    { dealid: 'd3', name: 'Data migration', owner: 'Anna Novak', value: 31000 },
    { dealid: 'd4', name: 'Licence upgrade', owner: 'Ben Carter', value: 22000 },
    { dealid: 'd5', name: 'Field service app', owner: 'Ben Carter', value: 56000 },
]

export const loadDealsOf = async (owner: string) => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS.filter(deal => deal.owner === owner),
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' },
        columns: COLUMNS,
    }),
})
