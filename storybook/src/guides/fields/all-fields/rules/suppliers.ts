import { installXrm } from '@talxis/frontend'

export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const SUPPLIERS: IRecordReference[] = [
    { entityType: 'account', id: 's-01', name: 'Contoso Coffee' },
    { entityType: 'account', id: 's-02', name: 'Fabrikam Roasters' },
    { entityType: 'account', id: 's-03', name: 'Northwind Traders' },
]

export const searchSuppliers = async (entityNames: string[], query: string) => SUPPLIERS
    .filter(supplier => (supplier.name ?? '').toLowerCase().includes(query.toLowerCase()))

//outside Dataverse a lookup needs the names of its tables
Object.assign(installXrm().Utility, {
    getEntityMetadata: async (entityName: string) => ({ LogicalName: entityName, DisplayName: 'Supplier' }),
})
