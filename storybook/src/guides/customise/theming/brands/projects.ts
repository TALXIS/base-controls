import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'On track', Color: '#107c10' },
    { Value: 3, Label: 'At risk', Color: '#d13438' },
    { Value: 4, Label: 'Done', Color: '#0f6cbd' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 100 },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
    { name: 'budget', displayName: 'Budget', dataType: DataTypes.Currency, isHidden: true },
    { name: 'iskey', displayName: 'Key project', dataType: DataTypes.TwoOptions, isHidden: true },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const FIRST_ID = 'p1'

const PROJECTS = [
    { projectid: FIRST_ID, name: 'Warehouse move', owner: 'Marta Nowak', status: 2, progress: 70, due: inDays(24), budget: 48000, iskey: true },
    { projectid: 'p2', name: 'New web shop', owner: 'Ben Carter', status: 3, progress: 35, due: inDays(11), budget: 72000, iskey: true },
    { projectid: 'p3', name: 'Loyalty app', owner: 'Inês Costa', status: 2, progress: 55, due: inDays(47), budget: 35500, iskey: false },
    { projectid: 'p4', name: 'Supplier audit', owner: 'Pieter Claes', status: 4, progress: 100, due: inDays(-6), budget: 12000, iskey: false },
    { projectid: 'p5', name: 'Winter training', owner: 'Aoife Byrne', status: 1, progress: 0, due: inDays(68), budget: 8400, iskey: false },
    { projectid: 'p6', name: 'Solar roof', owner: 'Camille Durand', status: 2, progress: 20, due: inDays(95), budget: 96000, iskey: true },
]

export const createProjects = () => {
    const provider = new MemoryDataProvider({
        dataSource: PROJECTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project', QuickFindColumns: ['name', 'owner'] },
    })
    provider.setSelectedRecordIds([FIRST_ID])
    return provider
}
