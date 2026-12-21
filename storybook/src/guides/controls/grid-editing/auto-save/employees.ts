import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

//stands in for your API, which takes a moment to save
class EmployeesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 1500))
        return super.onRecordSave(record)
    }
}

export const createEmployeesProvider = () => new EmployeesProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
})
