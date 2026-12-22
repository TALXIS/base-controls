import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'movetask', name: '' }]

export const PLAN_DAYS = { start: dayjs(day(-1)).toDate(), end: dayjs(day(26)).toDate() }

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'movetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'prepare', subject: 'Preparation', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(4), done: 100 },
    { taskid: 'lease', subject: 'Sign lease', parentid: parent('prepare'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(2), done: 100 },
    { taskid: 'movers', subject: 'Book movers', parentid: parent('prepare'), stackrank: '0|200000:', statecode: 0, start: day(3), due: day(4), done: 100 },
    { taskid: 'pack', subject: 'Packing', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(7), due: day(11), done: 45 },
    { taskid: 'desks', subject: 'Pack desks', parentid: parent('pack'), stackrank: '0|100000:', statecode: 0, start: day(7), due: day(10), done: 60 },
    { taskid: 'archive', subject: 'Archive files', parentid: parent('pack'), stackrank: '0|200000:', statecode: 0, start: day(8), due: day(11), done: 30 },
    { taskid: 'movein', subject: 'Moving in', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(14), due: day(21), done: 0 },
    { taskid: 'furniture', subject: 'Move desks', parentid: parent('movein'), stackrank: '0|100000:', statecode: 0, start: day(14), due: day(15), done: 0 },
    { taskid: 'network', subject: 'Network', parentid: parent('movein'), stackrank: '0|200000:', statecode: 0, start: day(16), due: day(20), done: 0 },
    { taskid: 'firstday', subject: 'First day', parentid: parent('movein'), stackrank: '0|300000:', statecode: 0, start: null, due: day(21), done: 0 },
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
