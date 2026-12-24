import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const ON_TRACK = 1
export const AT_RISK = 2
export const BLOCKED = 3

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const PROJECT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 200, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'health', displayName: 'Health', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: ON_TRACK, Label: 'On track', Color: '#107c10' },
        { Value: AT_RISK, Label: 'At risk', Color: '#ca5010' },
        { Value: BLOCKED, Label: 'Blocked', Color: '#a4262c' },
    ] } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'lead', displayName: 'Lead', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const PROJECTS = [
    { projectid: 'p1', name: 'Mobile banking app', lead: 'Anna Novak', health: ON_TRACK, progress: 80, due: inDays(38) },
    { projectid: 'p2', name: 'Payroll migration', lead: 'Ben Carter', health: AT_RISK, progress: 40, due: inDays(9) },
    { projectid: 'p3', name: 'Customer portal', lead: 'Chloé Martin', health: ON_TRACK, progress: 100, due: inDays(-12) },
    { projectid: 'p4', name: 'Data warehouse', lead: 'David Kim', health: BLOCKED, progress: 20, due: inDays(80) },
    { projectid: 'p5', name: 'Warehouse scanners', lead: 'Eva Horák', health: ON_TRACK, progress: 60, due: inDays(45) },
    { projectid: 'p6', name: 'Intranet redesign', lead: 'Anna Novak', health: AT_RISK, progress: 70, due: inDays(3) },
]

export const createProjectsProvider = () => new MemoryDataProvider({
    dataSource: PROJECTS,
    metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project' },
    columns: PROJECT_COLUMNS,
})
