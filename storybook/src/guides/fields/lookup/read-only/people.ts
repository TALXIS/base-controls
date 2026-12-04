export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const MANAGERS: IRecordReference[] = [
    { entityType: 'contact', id: 'm-01', name: 'Grace Okafor' },
    { entityType: 'contact', id: 'm-02', name: 'Lukas Novak' },
    { entityType: 'contact', id: 'm-03', name: 'Hana Sato' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'contact', DisplayName: 'Manager', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' }),
    })
}

export const searchManagers = async (entityNames: string[], query: string) => MANAGERS
    .filter(manager => (manager.name ?? '').toLowerCase().includes(query.toLowerCase()))
