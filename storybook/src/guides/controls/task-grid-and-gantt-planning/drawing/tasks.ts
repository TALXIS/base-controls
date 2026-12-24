import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'launchtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'launchtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'product', subject: 'Product', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(11), done: 70 },
    { taskid: 'firmware', subject: 'Firmware', parentid: parent('product'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(6), done: 100 },
    { taskid: 'packaging', subject: 'Packaging', parentid: parent('product'), stackrank: '0|200000:', statecode: 0, start: day(7), due: day(11), done: 40 },
    { taskid: 'market', subject: 'Marketing', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(14), due: day(25), done: 0 },
    { taskid: 'reviews', subject: 'Review units', parentid: parent('market'), stackrank: '0|100000:', statecode: 0, start: day(14), due: day(18), done: 0 },
    { taskid: 'press', subject: 'Press release', parentid: parent('market'), stackrank: '0|200000:', statecode: 0, start: null, due: null, done: 0 },
    { taskid: 'ads', subject: 'Launch ads', parentid: parent('market'), stackrank: '0|300000:', statecode: 0, start: day(21), due: day(25), done: 0 },
    { taskid: 'ship', subject: 'Sales', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(21), due: day(28), done: 0 },
    { taskid: 'stores', subject: 'Stock stores', parentid: parent('ship'), stackrank: '0|100000:', statecode: 0, start: day(21), due: day(27), done: 0 },
    { taskid: 'golive', subject: 'Launch day', parentid: parent('ship'), stackrank: '0|200000:', statecode: 0, start: null, due: day(28), done: 0 },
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
