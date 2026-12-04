export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const CUSTOMERS: IRecordReference[] = [
    { entityType: 'account', id: 'a-2001', name: 'Alpine Ski House' },
    { entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' },
    { entityType: 'account', id: 'a-2003', name: 'Coho Winery' },
    { entityType: 'contact', id: 'c-3001', name: 'Kim Abercrombie' },
    { entityType: 'contact', id: 'c-3002', name: 'Diego Siciliani' },
    { entityType: 'contact', id: 'c-3003', name: 'Lidia Holloway' },
]

const TABLES: Record<string, object> = {
    account: { LogicalName: 'account', DisplayName: 'Company', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    contact: { LogicalName: 'contact', DisplayName: 'Person', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
}

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, { getEntityMetadata: async (entityName: string) => TABLES[entityName] })
}

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(record => entityNames.includes(record.entityType) && (record.name ?? '').toLowerCase().includes(query.toLowerCase()))
