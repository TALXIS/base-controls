import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//counted from today
const day = (offset: number) => dayjs().add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'booktask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', PrimaryNameAttribute: 'subject', QuickFindColumns: ['subject'], LogicalName: 'booktask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'write', subject: 'Finish the text', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(-7), due: day(6), done: 80 },
    { taskid: 'draft', subject: 'Last chapter', parentid: parent('write'), stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(-7), due: day(1), done: 90 },
    { taskid: 'edit', subject: 'Edit the text', parentid: parent('write'), stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(-3), due: day(6), done: 50 },
    { taskid: 'make', subject: 'Make the book', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(7), due: day(20), done: 0 },
    { taskid: 'cover', subject: 'Design the cover', parentid: parent('make'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(7), due: day(11), done: 0 },
    { taskid: 'proof', subject: 'Read the proofs', parentid: parent('make'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: day(12), due: day(17), done: 0 },
    { taskid: 'printing', subject: 'Print the book', parentid: parent('make'), stackrank: '0|300000:', statecode: 0, owner: 'Owen Price', start: day(18), due: day(20), done: 0 },
    { taskid: 'publish', subject: 'Publish it', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Zoe Lam', start: day(14), due: day(27), done: 0 },
    { taskid: 'bookshops', subject: 'Call bookshops', parentid: parent('publish'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(14), due: day(19), done: 0 },
    { taskid: 'party', subject: 'Launch party', parentid: parent('publish'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: null, due: day(27), done: 0 },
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
