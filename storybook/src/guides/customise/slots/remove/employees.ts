import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DEPARTMENTS = [
    { Value: 1, Label: 'Stores', Color: '#0f6cbd' },
    { Value: 2, Label: 'Roastery', Color: '#8a5a3b' },
    { Value: 3, Label: 'Office', Color: '#8764b8' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Employee', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, metadata: { OptionSet: DEPARTMENTS }, visualSizeFactor: 120 },
    { name: 'office', displayName: 'Based in', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'startdate', displayName: 'Joined', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const EMPLOYEES = [
    { employeeid: 'e1', name: 'Marta Nowak', department: 1, office: 'Kraków', startdate: '2021-03-01' },
    { employeeid: 'e2', name: 'Camille Durand', department: 1, office: 'Lyon', startdate: '2019-09-16' },
    { employeeid: 'e3', name: 'Jonas Weber', department: 2, office: 'Hamburg', startdate: '2020-01-06' },
    { employeeid: 'e4', name: 'Inês Costa', department: 1, office: 'Porto', startdate: '2022-05-02' },
    { employeeid: 'e5', name: 'Eva Svobodová', department: 3, office: 'Prague', startdate: '2018-11-12' },
    { employeeid: 'e6', name: 'Pieter Claes', department: 1, office: 'Ghent', startdate: '2023-02-20' },
    { employeeid: 'e7', name: 'Luca Bianchi', department: 2, office: 'Bologna', startdate: '2021-07-19' },
    { employeeid: 'e8', name: 'Aoife Byrne', department: 1, office: 'Dublin', startdate: '2024-04-08' },
    { employeeid: 'e9', name: 'Erik Lindqvist', department: 3, office: 'Gothenburg', startdate: '2020-10-05' },
]

export const loadEmployees = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EMPLOYEES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee' },
        pageSize: 3,
    }),
})
