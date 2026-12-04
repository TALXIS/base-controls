export interface ISupplier {
    entityType: string
    id: string
    name?: string
    category?: string
}

export const SUPPLIERS: ISupplier[] = [
    { entityType: 'account', id: 's-01', name: 'Litware Paper', category: 'Office supplies' },
    { entityType: 'account', id: 's-02', name: 'Graphic Design Institute', category: 'Print and signage' },
    { entityType: 'account', id: 's-03', name: 'Lamna Healthcare', category: 'First aid' },
    { entityType: 'account', id: 's-04', name: 'Trey Research', category: 'Lab equipment' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Supplier', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchSuppliers = async (entityNames: string[], query: string) => SUPPLIERS
    .filter(supplier => (supplier.name ?? '').toLowerCase().includes(query.toLowerCase()))
