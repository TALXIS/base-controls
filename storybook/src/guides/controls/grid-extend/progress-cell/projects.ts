import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const ON_TRACK = 1
export const AT_RISK = 2
export const BLOCKED = 3

export const PROJECT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'lead', displayName: 'Lead', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'health', displayName: 'Health', dataType: DataTypes.OptionSet, visualSizeFactor: 115, metadata: { OptionSet: [
        { Value: ON_TRACK, Label: 'On track', Color: '#107c10' },
        { Value: AT_RISK, Label: 'At risk', Color: '#ca5010' },
        { Value: BLOCKED, Label: 'Blocked', Color: '#a4262c' },
    ] } },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 210, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'budget', displayName: 'Budget', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

export const PROJECTS = [
    { projectid: 'p1', name: 'Mobile banking app', lead: 'Anna Novak', health: ON_TRACK, progress: 80, due: '2027-01-29', budget: 240000 },
    { projectid: 'p2', name: 'Payroll migration', lead: 'Ben Carter', health: AT_RISK, progress: 40, due: '2026-12-18', budget: 96000 },
    { projectid: 'p3', name: 'Customer portal', lead: 'Chloé Martin', health: ON_TRACK, progress: 100, due: '2026-11-30', budget: 132000 },
    { projectid: 'p4', name: 'Data warehouse', lead: 'David Kim', health: BLOCKED, progress: 20, due: '2027-03-12', budget: 310000 },
    { projectid: 'p5', name: 'Warehouse scanners', lead: 'Eva Horák', health: ON_TRACK, progress: 60, due: '2027-02-05', budget: 54000 },
    { projectid: 'p6', name: 'Intranet redesign', lead: 'Anna Novak', health: AT_RISK, progress: 70, due: '2026-12-22', budget: 38000 },
    { projectid: 'p7', name: 'Security audit', lead: 'Ben Carter', health: ON_TRACK, progress: 30, due: '2027-01-15', budget: 27500 },
    { projectid: 'p8', name: 'Chatbot pilot', lead: 'Chloé Martin', health: BLOCKED, progress: 10, due: '2027-02-26', budget: 45000 },
]

export const createProjectsProvider = () => new MemoryDataProvider({
    dataSource: PROJECTS,
    metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project' },
    columns: PROJECT_COLUMNS,
})
