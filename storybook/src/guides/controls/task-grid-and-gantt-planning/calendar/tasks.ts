import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'kitchentask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'kitchentask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'kitchen', subject: 'Kitchen', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(7), due: day(14), done: 40 },
    { taskid: 'strip', subject: 'Old units out', parentid: parent('kitchen'), stackrank: '0|100000:', statecode: 0, start: day(7), due: day(7), done: 100 },
    { taskid: 'cabinets', subject: 'Cabinets', parentid: parent('kitchen'), stackrank: '0|200000:', statecode: 0, start: day(8), due: day(9), done: 50 },
    { taskid: 'sockets', subject: 'Sockets', parentid: parent('kitchen'), stackrank: '0|300000:', statecode: 0, start: day(11), due: day(11), done: 0 },
    { taskid: 'worktops', subject: 'Worktops', parentid: parent('kitchen'), stackrank: '0|400000:', statecode: 0, start: day(14), due: day(14), done: 0 },
    { taskid: 'finish', subject: 'Finishing', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(15), due: day(18), done: 0 },
    { taskid: 'tiles', subject: 'Tile walls', parentid: parent('finish'), stackrank: '0|100000:', statecode: 0, start: day(15), due: day(16), done: 0 },
    { taskid: 'paint', subject: 'Paint walls', parentid: parent('finish'), stackrank: '0|200000:', statecode: 0, start: day(17), due: day(17), done: 0 },
    { taskid: 'handover', subject: 'Hand over', parentid: parent('finish'), stackrank: '0|300000:', statecode: 0, start: null, due: day(18), done: 0 },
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
