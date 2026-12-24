import { IDatasetControlViewsStore } from '@talxis/frontend'
import { DataTypes, IColumn, IDataProvider, MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'holiday', displayName: 'Days off left', dataType: DataTypes.WholeNone, visualSizeFactor: 120 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', location: 'Prague', holiday: 12, phone: '+420 224 555 011' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', location: 'London', holiday: 4, phone: '+44 20 5550 0121' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', location: 'Paris', holiday: 18, phone: '+33 1 55 50 01 33' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', location: 'London', holiday: 16, phone: '+44 20 5550 0144' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', location: 'Prague', holiday: 21, phone: '+420 224 555 015' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', location: 'London', holiday: 7, phone: '+44 20 5550 0166' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', location: 'London', holiday: 11, phone: '+44 20 5550 0177' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Support specialist', location: 'Paris', holiday: 9, phone: '+33 1 55 50 01 88' },
]

const createProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: EMPLOYEES,
        metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    })
    //what the views and Edit columns pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}

const getView = async (viewId: string, provider: IDataProvider) => {
    if (viewId === 'support') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'role', conditionOperator: Operators.BeginsWith.Value, value: 'Support' }] })
    }
    return { columns: COLUMNS.map(({ name }) => ({ name })) }
}

export const loadEmployees = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createProvider(),
    getViews: async () => [{ id: 'everyone', name: 'Everyone', default: true }, { id: 'support', name: 'Support team' }],
    getView,
})
