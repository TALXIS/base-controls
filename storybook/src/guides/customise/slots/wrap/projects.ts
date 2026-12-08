import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'lead', displayName: 'Lead', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 }, visualSizeFactor: 200 },
]

const PROJECTS = [
    { projectid: 'p1', name: 'Kraków fit-out', lead: 'Marta Nowak', due: '2026-12-10', progress: 85 },
    { projectid: 'p2', name: 'Loyalty app launch', lead: 'Ben Carter', due: '2027-01-20', progress: 40 },
    { projectid: 'p3', name: 'New espresso blend', lead: 'Giulia Romano', due: '2027-02-14', progress: 15 },
    { projectid: 'p4', name: 'Ghent lease renewal', lead: 'Pieter Claes', due: '2026-11-30', progress: 100 },
    { projectid: 'p5', name: 'Staff training, winter', lead: 'Aoife Byrne', due: '2026-12-22', progress: 60 },
]

export const loadProjects = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PROJECTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project' },
    }),
})
