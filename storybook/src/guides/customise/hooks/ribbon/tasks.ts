import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, IDataProvider, MemoryDataProvider } from '@talxis/frontend/data'

const DONE = 3

const STATUSES = [
    { Value: 1, Label: 'To do', Color: '#605e5c' },
    { Value: 2, Label: 'In progress', Color: '#0078d4' },
    { Value: DONE, Label: 'Done', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'task', displayName: 'Task', dataType: DataTypes.SingleLineText, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

const TASKS = [
    { id: 't1', task: 'Book the launch venue', owner: 'Mia Novak', status: DONE, due: inDays(-4) },
    { id: 't2', task: 'Write the press release', owner: 'Jonas Berg', status: 2, due: inDays(1) },
    { id: 't3', task: 'Print the brochures', owner: 'Mia Novak', status: 1, due: inDays(3) },
    { id: 't4', task: 'Send the invitations', owner: 'Aisha Khan', status: 1, due: inDays(5) },
    { id: 't5', task: 'Rehearse the keynote', owner: 'Jonas Berg', status: 1, due: inDays(8) },
]

export const markDone = async (provider: IDataProvider) => {
    provider.getSelectedRecordIds().forEach(id => provider.getRecordsMap()[id].setValue('status', DONE))
    await provider.save()
    provider.clearSelectedRecordIds()
}

export const loadTasks = async (): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: TASKS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'task', LogicalName: 'task' },
    })
    provider.setSelectedRecordIds(['t2', 't3'])
    return { provider }
}
