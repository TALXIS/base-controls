export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const ACCOUNTS: IRecordReference[] = [
    { entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' },
    { entityType: 'account', id: 'a-1002', name: 'Fabrikam Bakery' },
    { entityType: 'account', id: 'a-1003', name: 'Northwind Traders' },
    { entityType: 'account', id: 'a-1004', name: 'Adventure Works Cycles' },
    { entityType: 'account', id: 'a-1005', name: 'Tailspin Toys' },
]

export const CONTACTS: IRecordReference[] = [
    { entityType: 'contact', id: 'c-2001', name: 'Ana Bowman' },
    { entityType: 'contact', id: 'c-2002', name: 'Ravi Patel' },
    { entityType: 'contact', id: 'c-2003', name: 'Mia Chen' },
    { entityType: 'contact', id: 'c-2004', name: 'Jonas Weber' },
]

const TABLES: { [name: string]: { LogicalName: string, DisplayName: string, PrimaryIdAttribute: string, PrimaryNameAttribute: string } } = {
    account: { LogicalName: 'account', DisplayName: 'Account', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    contact: { LogicalName: 'contact', DisplayName: 'Contact', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
}

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, { getEntityMetadata: async (entityName: string) => TABLES[entityName] })
}

export const searchRecords = async (entityNames: string[], query: string) => [...ACCOUNTS, ...CONTACTS]
    .filter(record => entityNames.includes(record.entityType) && (record.name ?? '').toLowerCase().includes(query.toLowerCase()))
