import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'apptask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'apptask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'design', subject: 'Design', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(9), done: 80 },
    { taskid: 'flows', subject: 'Sketch flows', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(3), done: 100 },
    { taskid: 'mockups', subject: 'Mock-ups', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, start: day(4), due: day(9), done: 60 },
    { taskid: 'build', subject: 'Build', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(7), due: day(24), done: 20 },
    { taskid: 'ios', subject: 'iOS app', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, start: day(7), due: day(18), done: 30 },
    { taskid: 'android', subject: 'Android app', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, start: day(9), due: day(21), done: 20 },
    { taskid: 'beta', subject: 'Beta test', parentid: parent('build'), stackrank: '0|300000:', statecode: 0, start: day(21), due: day(24), done: 0 },
    { taskid: 'review', subject: 'Store review', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(28), due: day(31), done: 0 },
    { taskid: 'launch', subject: 'Release', parentid: null, stackrank: '0|400000:', statecode: 0, start: null, due: day(32), done: 0 },
]

//without it a date shows as the day before west of Greenwich
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 190 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: DATE_ONLY },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', isHidden: true, metadata: DATE_ONLY },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
