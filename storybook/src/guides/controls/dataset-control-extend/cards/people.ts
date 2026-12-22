import { IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'today', displayName: 'Today', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'In the office', Color: '#107c10' },
        { Value: 2, Label: 'At home', Color: '#0078d4' },
        { Value: 3, Label: 'On holiday', Color: '#c19c00' },
    ] } },
    { name: 'city', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
]

const PEOPLE = [
    { personid: 'p1', name: 'Anna Novak', role: 'Account manager', today: 1, city: 'Prague', phone: '+420 224 555 011' },
    { personid: 'p2', name: 'Ben Carter', role: 'Account manager', today: 2, city: 'London', phone: '+44 20 5550 0121' },
    { personid: 'p3', name: 'Chloé Martin', role: 'Frontend developer', today: 1, city: 'Paris', phone: '+33 1 55 50 01 33' },
    { personid: 'p4', name: 'David Kim', role: 'Backend developer', today: 3, city: 'Prague', phone: '+420 224 555 014' },
    { personid: 'p5', name: 'Eva Svobodová', role: 'Engineering manager', today: 1, city: 'Prague', phone: '+420 224 555 015' },
    { personid: 'p6', name: 'Farid Haddad', role: 'Support specialist', today: 1, city: 'London', phone: '+44 20 5550 0166' },
    { personid: 'p7', name: 'Greta Lund', role: 'Support lead', today: 2, city: 'London', phone: '+44 20 5550 0177' },
    { personid: 'p8', name: 'Hugo Weber', role: 'Mobile developer', today: 3, city: 'Paris', phone: '+33 1 55 50 01 88' },
    { personid: 'p9', name: 'Ines Costa', role: 'Accountant', today: 1, city: 'London', phone: '+44 20 5550 0199' },
]

/** What each view keeps beside its columns: how its records are drawn. */
export interface IPeopleViewData {
    layout: 'cards' | 'list'
}

const createProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: PEOPLE,
        metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name', 'role', 'city'] },
        pageSize: 6,
    })
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

export const loadPeople = async (): Promise<IDatasetControlViewsStore<IPeopleViewData>> => ({
    provider: createProvider(),
    getViews: async () => [{ id: 'cards', name: 'As cards', default: true }, { id: 'list', name: 'As a list' }],
    getView: async viewId => ({
        columns: COLUMNS.map(({ name }) => ({ name })),
        data: { layout: viewId === 'cards' ? 'cards' : 'list' },
    }),
})
