export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const PEOPLE: IRecordReference[] = [
    { entityType: 'contact', id: 'p-01', name: 'Ana Bowman' },
    { entityType: 'contact', id: 'p-02', name: 'Ravi Patel' },
    { entityType: 'contact', id: 'p-03', name: 'Mia Chen' },
    { entityType: 'contact', id: 'p-04', name: 'Jonas Weber' },
    { entityType: 'contact', id: 'p-05', name: 'Sofia Rossi' },
    { entityType: 'contact', id: 'p-06', name: 'Omar Haddad' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'contact', DisplayName: 'Person', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' }),
    })
}

export const searchPeople = async (entityNames: string[], query: string) => PEOPLE
    .filter(person => (person.name ?? '').toLowerCase().includes(query.toLowerCase()))
