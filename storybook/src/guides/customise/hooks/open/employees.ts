import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DEPARTMENTS = [
    { Value: 1, Label: 'Engineering', Color: '#0078d4' },
    { Value: 2, Label: 'Design', Color: '#8764b8' },
    { Value: 3, Label: 'Sales', Color: '#107c10' },
    { Value: 4, Label: 'Finance', Color: '#c19c00' },
]

const COLUMNS: IColumn[] = [
    { name: 'fullname', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, metadata: { OptionSet: DEPARTMENTS }, visualSizeFactor: 130 },
    { name: 'office', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone, isHidden: true },
]

const EMPLOYEES = [
    { id: 'e1', fullname: 'Eva Horáková', jobtitle: 'Engineering manager', department: 1, office: 'Prague', email: 'eva.horakova@contoso.com', phone: '+420 601 234 567' },
    { id: 'e2', fullname: 'Lukas Meier', jobtitle: 'Product designer', department: 2, office: 'Vienna', email: 'lukas.meier@contoso.com', phone: '+43 660 123 4567' },
    { id: 'e3', fullname: 'Zofia Wiśniewska', jobtitle: 'Account executive', department: 3, office: 'Kraków', email: 'zofia.wisniewska@contoso.com', phone: '+48 512 345 678' },
    { id: 'e4', fullname: 'Tomás Rivera', jobtitle: 'Financial analyst', department: 4, office: 'Madrid', email: 'tomas.rivera@contoso.com', phone: '+34 612 345 678' },
    { id: 'e5', fullname: 'Ingrid Dahl', jobtitle: 'Senior developer', department: 1, office: 'Oslo', email: 'ingrid.dahl@contoso.com', phone: '+47 412 34 567' },
]

export const loadEmployees = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EMPLOYEES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'fullname', LogicalName: 'employee' },
    }),
})
