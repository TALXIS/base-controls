import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'office', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'started', displayName: 'Started', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Marta Nowak', role: 'Head of logistics', department: 'Operations', office: 'Kraków', started: '2019-03-01' },
    { employeeid: 'e2', name: 'Tomáš Dvořák', role: 'Warehouse lead', department: 'Operations', office: 'Brno', started: '2021-06-14' },
    { employeeid: 'e3', name: 'Lena Fischer', role: 'Account manager', department: 'Sales', office: 'Vienna', started: '2020-09-01' },
    { employeeid: 'e4', name: 'Ben Carter', role: 'Customer support', department: 'Service', office: 'Prague', started: '2023-01-09' },
    { employeeid: 'e5', name: 'Chloé Martin', role: 'Product designer', department: 'Product', office: 'Prague', started: '2022-04-19' },
    { employeeid: 'e6', name: 'David Kim', role: 'Data analyst', department: 'Finance', office: 'Vienna', started: '2024-02-05' },
]

export const createEmployeesProvider = () => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee' },
    columns: EMPLOYEE_COLUMNS,
})
