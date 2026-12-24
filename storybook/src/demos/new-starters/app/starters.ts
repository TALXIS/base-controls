import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'
import dayjs from 'dayjs'
import { createJobs, getProgress } from './jobs'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'New starter', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'progress', displayName: 'Ready', dataType: DataTypes.WholeNone, visualSizeFactor: 130 },
    { name: 'starts', displayName: 'First day', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'team', displayName: 'Team', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

//the first day, and how many jobs are done
const STARTERS = [
    { starterid: 'priya', name: 'Priya Nair', team: 'Sales', starts: inDays(2), done: 2 },
    { starterid: 'jonas', name: 'Jonas Peeters', team: 'Finance', starts: inDays(6), done: 4 },
    { starterid: 'ines', name: 'Inês Costa', team: 'Design', starts: inDays(12), done: 3 },
    { starterid: 'tom', name: 'Tom Baker', team: 'Support', starts: inDays(19), done: 1 },
    { starterid: 'mia', name: 'Mia Olsen', team: 'Sales', starts: inDays(33), done: 0 },
].map(({ done, ...starter }) => {
    createJobs(starter.starterid, starter.starts, done)
    return { ...starter, progress: getProgress(starter.starterid) }
})

export const loadStarters = async () => {
    const provider = new MemoryDataProvider({
        dataSource: STARTERS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'starterid', PrimaryNameAttribute: 'name', LogicalName: 'starter' },
    })
    provider.setSelectedRecordIds([STARTERS[0].starterid])
    return { provider }
}
