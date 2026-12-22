import { installXrm } from '@talxis/frontend'

export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

interface ICustomer {
    id: string
    name: string
    city: string
    paysWithin: string
}

export const CUSTOMERS: ICustomer[] = [
    { id: 'a-1001', name: 'Contoso Coffee', city: 'Seattle', paysWithin: '30 days' },
    { id: 'a-1002', name: 'Fabrikam Bakery', city: 'Portland', paysWithin: '14 days' },
    { id: 'a-1003', name: 'Northwind Traders', city: 'Vancouver', paysWithin: '60 days' },
    { id: 'a-1004', name: 'Fourth Coffee', city: 'Denver', paysWithin: '30 days' },
    { id: 'a-1005', name: 'Tailspin Toys', city: 'Austin', paysWithin: '14 days' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
Object.assign(installXrm().Utility, {
    getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Customer', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
})

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(customer => customer.name.toLowerCase().includes(query.toLowerCase()))
    .map(customer => ({ entityType: 'account', id: customer.id, name: customer.name }))
