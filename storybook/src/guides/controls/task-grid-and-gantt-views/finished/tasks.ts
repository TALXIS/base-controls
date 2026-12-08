import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'housetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'housetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'ground', subject: 'Groundworks', parentid: null, stackrank: '0|100000:', statecode: 1, owner: 'Erik Holm', start: day(0), due: day(9), done: 100 },
    { taskid: 'dig', subject: 'Dig the foundations', parentid: parent('ground'), stackrank: '0|100000:', statecode: 1, owner: 'Erik Holm', start: day(0), due: day(4), done: 100 },
    { taskid: 'pour', subject: 'Pour the slab', parentid: parent('ground'), stackrank: '0|200000:', statecode: 1, owner: 'Erik Holm', start: day(7), due: day(9), done: 100 },
    { taskid: 'shell', subject: 'Build the shell', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(10), due: day(25), done: 30 },
    { taskid: 'walls', subject: 'Raise the walls', parentid: parent('shell'), stackrank: '0|100000:', statecode: 1, owner: 'Nina Kowal', start: day(10), due: day(16), done: 100 },
    { taskid: 'roof', subject: 'Put on the roof', parentid: parent('shell'), stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(17), due: day(22), done: 0 },
    { taskid: 'windows', subject: 'Fit the windows', parentid: parent('shell'), stackrank: '0|300000:', statecode: 0, owner: 'Erik Holm', start: day(22), due: day(25), done: 0 },
    { taskid: 'inside', subject: 'Fit out inside', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Nina Kowal', start: day(28), due: day(42), done: 0 },
    { taskid: 'wiring', subject: 'Wire the house', parentid: parent('inside'), stackrank: '0|100000:', statecode: 0, owner: 'Erik Holm', start: day(28), due: day(32), done: 0 },
    { taskid: 'kitchen', subject: 'Fit the kitchen', parentid: parent('inside'), stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(35), due: day(42), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Builder', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
