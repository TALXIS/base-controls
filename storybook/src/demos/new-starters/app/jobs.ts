import { StackRank } from '@talxis/frontend'
import type { IChecklistFieldMapping } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'
import dayjs from 'dayjs'

export const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const PEOPLE_TEAM = 1
const IT = 2
const MANAGER = 3

const OWNERS = [
    { Value: PEOPLE_TEAM, Label: 'People team', Color: '#8764b8' },
    { Value: IT, Label: 'IT', Color: '#0078d4' },
    { Value: MANAGER, Label: 'Manager', Color: '#038387' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Job', dataType: DataTypes.SingleLineText, visualSizeFactor: 240 },
    { name: 'owner', displayName: 'Who', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: OWNERS } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
]

//what every new starter needs, with its due date in days before the first day
const STANDARD_JOBS = [
    { name: 'Send the contract', owner: PEOPLE_TEAM, daysBefore: 21 },
    { name: 'Tell the team', owner: MANAGER, daysBefore: 14 },
    { name: 'Order a laptop', owner: IT, daysBefore: 7 },
    { name: 'Create the accounts', owner: IT, daysBefore: 3 },
    { name: 'Plan the first week', owner: MANAGER, daysBefore: 2 },
    { name: 'Book the welcome lunch', owner: MANAGER, daysBefore: 1 },
]

interface IJob {
    jobid: string
    name: string
    owner: number | null
    due: string | null
    completed: boolean
    stackrank: string
}

const JOBS: { [starterId: string]: IJob[] } = {}

/** Gives a starter the standard jobs, the first `done` of them ticked off. */
export const createJobs = (starterId: string, firstDay: string, done: number) => {
    let stackrank: string | undefined
    JOBS[starterId] = STANDARD_JOBS.map(({ daysBefore, ...job }, index) => {
        stackrank = StackRank.between(stackrank)
        return { ...job, jobid: `${starterId}-${index}`, due: dayjs(firstDay).subtract(daysBefore, 'day').format('YYYY-MM-DD'), completed: index < done, stackrank }
    })
}

/** How many percent of a starter's jobs are done. */
export const getProgress = (starterId: string) => {
    const jobs = JOBS[starterId]
    return Math.round(jobs.filter(job => job.completed).length / jobs.length * 100)
}

//every change is saved into JOBS
export const createJobsProvider = (starterId: string) => new MemoryDataProvider({
    dataSource: JOBS[starterId],
    columns: COLUMNS,
    metadata: { PrimaryIdAttribute: 'jobid', PrimaryNameAttribute: 'name', LogicalName: 'job' },
})
