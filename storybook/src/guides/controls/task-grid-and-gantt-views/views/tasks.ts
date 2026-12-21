import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'booktask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', PrimaryNameAttribute: 'subject', LogicalName: 'booktask', QuickFindColumns: ['subject'] }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'write', subject: 'Finish the manuscript', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(0), due: day(11), done: 80 },
    { taskid: 'draft', subject: 'Write the last chapter', parentid: parent('write'), stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(0), due: day(6), done: 100 },
    { taskid: 'edit', subject: 'Edit the manuscript', parentid: parent('write'), stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(4), due: day(11), done: 50 },
    { taskid: 'make', subject: 'Make the book', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(12), due: day(25), done: 0 },
    { taskid: 'cover', subject: 'Design the cover', parentid: parent('make'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(12), due: day(16), done: 0 },
    { taskid: 'proof', subject: 'Read the proofs', parentid: parent('make'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: day(17), due: day(22), done: 0 },
    { taskid: 'printing', subject: 'Print 5,000 copies', parentid: parent('make'), stackrank: '0|300000:', statecode: 0, owner: 'Owen Price', start: day(23), due: day(25), done: 0 },
    { taskid: 'publish', subject: 'Publish', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Zoe Lam', start: day(19), due: day(32), done: 0 },
    { taskid: 'bookshops', subject: 'Pitch to bookshops', parentid: parent('publish'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(19), due: day(24), done: 0 },
    { taskid: 'party', subject: 'Hold the launch party', parentid: parent('publish'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: null, due: day(32), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
