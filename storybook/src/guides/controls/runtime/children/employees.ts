import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 150 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'office', displayName: 'Office', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLineText, isHidden: true },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'started', displayName: 'Started', dataType: DataTypes.DateAndTimeDateOnly, isHidden: true, metadata: { Behavior: DateTimeBehavior.DateOnly } },
]

const EMPLOYEES = [
    { employeeid: 'e1', name: 'Marta Nowak', role: 'Head of logistics', office: 'Kraków', phone: 'extension 114', started: '2019-03-01' },
    { employeeid: 'e2', name: 'Tomáš Dvořák', role: 'Warehouse lead', office: 'Brno', phone: 'extension 127', started: '2021-06-14' },
    { employeeid: 'e3', name: 'Lena Fischer', role: 'Account manager', office: 'Vienna', phone: 'extension 203', started: '2020-09-01' },
    { employeeid: 'e4', name: 'Ben Carter', role: 'Customer support', office: 'Prague', phone: 'extension 310', started: '2023-01-09' },
    { employeeid: 'e5', name: 'Chloé Martin', role: 'Product designer', office: 'Prague', phone: 'extension 342', started: '2022-04-19' },
]

export const createEmployeesProvider = () => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee' },
    columns: COLUMNS,
})
