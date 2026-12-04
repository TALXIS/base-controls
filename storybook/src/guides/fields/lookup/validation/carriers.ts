export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const CARRIERS: IRecordReference[] = [
    { entityType: 'account', id: 'k-01', name: 'Contoso Freight' },
    { entityType: 'account', id: 'k-02', name: 'Margie\'s Travel Cargo' },
    { entityType: 'account', id: 'k-03', name: 'Wingtip Express' },
    { entityType: 'account', id: 'k-04', name: 'Woodgrove Logistics' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Carrier', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchCarriers = async (entityNames: string[], query: string) => CARRIERS
    .filter(carrier => (carrier.name ?? '').toLowerCase().includes(query.toLowerCase()))
