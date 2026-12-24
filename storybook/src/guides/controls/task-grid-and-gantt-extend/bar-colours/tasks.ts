import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'festivaltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'festivaltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'site', subject: 'Site', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(14), done: 60 },
    { taskid: 'permit', subject: 'Permit', parentid: parent('site'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(2), done: 100 },
    { taskid: 'fence', subject: 'Fencing', parentid: parent('site'), stackrank: '0|200000:', statecode: 0, start: day(2), due: day(5), done: 50 },
    { taskid: 'stage', subject: 'Stage hire', parentid: parent('site'), stackrank: '0|300000:', statecode: 0, start: day(7), due: day(14), done: 40 },
    { taskid: 'acts', subject: 'Acts', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(4), due: day(19), done: 50 },
    { taskid: 'headliner', subject: 'Headliner', parentid: parent('acts'), stackrank: '0|100000:', statecode: 0, start: day(4), due: day(13), done: 80 },
    { taskid: 'local', subject: 'Local bands', parentid: parent('acts'), stackrank: '0|200000:', statecode: 0, start: day(7), due: day(14), done: 60 },
    { taskid: 'food', subject: 'Food trucks', parentid: parent('acts'), stackrank: '0|300000:', statecode: 0, start: day(15), due: day(19), done: 0 },
    { taskid: 'tickets', subject: 'Tickets', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(9), due: day(28), done: 10 },
    { taskid: 'shop', subject: 'Ticket shop', parentid: parent('tickets'), stackrank: '0|100000:', statecode: 0, start: day(9), due: day(14), done: 40 },
    { taskid: 'posters', subject: 'Posters', parentid: parent('tickets'), stackrank: '0|200000:', statecode: 0, start: day(16), due: day(28), done: 0 },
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
