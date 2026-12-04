export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export interface ICustomer {
    id: string
    name: string
    industry: string
    city: string
}

export const CUSTOMERS: ICustomer[] = [
    { id: 'a-1001', name: 'Contoso Coffee', industry: 'Café chain', city: 'Seattle' },
    { id: 'a-1002', name: 'Fabrikam Bakery', industry: 'Wholesale bakery', city: 'Portland' },
    { id: 'a-1003', name: 'Northwind Traders', industry: 'Food importer', city: 'Vancouver' },
    { id: 'a-1004', name: 'Fourth Coffee', industry: 'Roastery', city: 'Denver' },
    { id: 'a-1005', name: 'Tailspin Toys', industry: 'Toy shop', city: 'Austin' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Customer', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(customer => customer.name.toLowerCase().includes(query.toLowerCase()))
    .map(customer => ({ entityType: 'account', id: customer.id, name: customer.name }))
