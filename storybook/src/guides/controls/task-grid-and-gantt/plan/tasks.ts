import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'shoptask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'shoptask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'ready', subject: 'Fit-out', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(11), done: 60 },
    { taskid: 'keys', subject: 'Collect keys', parentid: parent('ready'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(0), done: 100 },
    { taskid: 'fitout', subject: 'Fit shelves', parentid: parent('ready'), stackrank: '0|200000:', statecode: 0, start: day(1), due: day(8), done: 70 },
    { taskid: 'signs', subject: 'Put up signs', parentid: parent('ready'), stackrank: '0|300000:', statecode: 0, start: day(9), due: day(11), done: 0 },
    { taskid: 'stock', subject: 'Stock', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(14), due: day(21), done: 0 },
    { taskid: 'order', subject: 'Order stock', parentid: parent('stock'), stackrank: '0|100000:', statecode: 0, start: day(14), due: day(16), done: 0 },
    { taskid: 'shelves', subject: 'Fill shelves', parentid: parent('stock'), stackrank: '0|200000:', statecode: 0, start: day(17), due: day(21), done: 0 },
    { taskid: 'open', subject: 'Opening', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(19), due: day(25), done: 0 },
    { taskid: 'staff', subject: 'Train staff', parentid: parent('open'), stackrank: '0|100000:', statecode: 0, start: day(19), due: day(23), done: 0 },
    { taskid: 'opening', subject: 'Opening day', parentid: parent('open'), stackrank: '0|200000:', statecode: 0, start: null, due: day(25), done: 0 },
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
