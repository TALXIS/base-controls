import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'offsitetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'offsitetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'venue', subject: 'Find a venue', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Sara Kim', start: day(0), due: day(4), done: 100 },
    { taskid: 'shortlist', subject: 'Shortlist three', parentid: parent('venue'), stackrank: '0|100000:', statecode: 0, owner: 'Sara Kim', start: day(0), due: day(2), done: 100 },
    { taskid: 'visit', subject: 'Visit the venues', parentid: parent('venue'), stackrank: '0|200000:', statecode: 0, owner: 'Leo Martin', start: day(3), due: day(4), done: 100 },
    { taskid: 'agenda', subject: 'Plan the agenda', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Leo Martin', start: day(7), due: day(11), done: 40 },
    { taskid: 'speakers', subject: 'Invite speakers', parentid: parent('agenda'), stackrank: '0|100000:', statecode: 0, owner: 'Leo Martin', start: day(7), due: day(9), done: 60 },
    { taskid: 'workshop', subject: 'Run a workshop', parentid: parent('agenda'), stackrank: '0|200000:', statecode: 0, owner: 'Sara Kim', start: day(9), due: day(11), done: 20 },
    { taskid: 'travel', subject: 'Arrange travel', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Sara Kim', start: day(14), due: day(18), done: 0 },
    { taskid: 'dinner', subject: 'Reserve dinner', parentid: parent('travel'), stackrank: '0|100000:', statecode: 0, owner: 'Leo Martin', start: day(17), due: day(18), done: 0 },
    { taskid: 'rooms', subject: 'Book the rooms', parentid: parent('travel'), stackrank: '0|200000:', statecode: 0, owner: 'Sara Kim', start: day(15), due: day(16), done: 0 },
    { taskid: 'coach', subject: 'Book the coach', parentid: parent('travel'), stackrank: '0|300000:', statecode: 0, owner: 'Sara Kim', start: day(14), due: day(15), done: 0 },
]

//without it a date shows as the day before west of Greenwich
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 190 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 120 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: DATE_ONLY },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
