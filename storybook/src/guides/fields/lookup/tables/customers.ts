import { installXrm } from '@talxis/frontend'

export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

const CUSTOMERS: IRecordReference[] = [
    { entityType: 'account', id: 'a-2001', name: 'Alpine Ski House' },
    { entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' },
    { entityType: 'account', id: 'a-2003', name: 'Coho Winery' },
    { entityType: 'contact', id: 'c-3001', name: 'Kim Abercrombie' },
    { entityType: 'contact', id: 'c-3002', name: 'Diego Siciliani' },
    { entityType: 'contact', id: 'c-3003', name: 'Lidia Holloway' },
]

export const TABLES: Record<string, { LogicalName: string, DisplayName: string, PrimaryIdAttribute: string, PrimaryNameAttribute: string }> = {
    account: { LogicalName: 'account', DisplayName: 'Company', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    contact: { LogicalName: 'contact', DisplayName: 'Person', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
}

//outside Dataverse the lookup reads its tables' names from Xrm
Object.assign(installXrm().Utility, { getEntityMetadata: async (entityName: string) => TABLES[entityName] })

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(record => entityNames.includes(record.entityType) && (record.name ?? '').toLowerCase().includes(query.toLowerCase()))
