import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'city', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
]

const PEOPLE = [
    { personid: 'p1', name: 'Anna Novak', role: 'Account manager', city: 'Prague', phone: '+420 224 555 011' },
    { personid: 'p2', name: 'Ben Carter', role: 'Account manager', city: 'London', phone: '+44 20 5550 0121' },
    { personid: 'p3', name: 'Chloé Martin', role: 'Frontend developer', city: 'Paris', phone: '+33 1 55 50 01 33' },
    { personid: 'p4', name: 'David Kim', role: 'Backend developer', city: 'Prague', phone: '+420 224 555 014' },
    { personid: 'p5', name: 'Eva Svobodová', role: 'Engineering manager', city: 'Prague', phone: '+420 224 555 015' },
    { personid: 'p6', name: 'Farid Haddad', role: 'Support specialist', city: 'London', phone: '+44 20 5550 0166' },
    { personid: 'p7', name: 'Greta Lund', role: 'Support lead', city: 'Paris', phone: '+33 1 55 50 01 77' },
    { personid: 'p8', name: 'Hugo Weber', role: 'Mobile developer', city: 'London', phone: '+44 20 5550 0188' },
]

export const loadPeople = async () => ({
    provider: new MemoryDataProvider({
        dataSource: PEOPLE,
        columns: COLUMNS,
        //the columns the search box looks through
        metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name', 'role', 'city'] },
    }),
})
