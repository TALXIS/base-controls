import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'storetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'storetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'ready', subject: 'Get the shop ready', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Petra Svoboda', start: day(0), due: day(11), done: 60 },
    { taskid: 'keys', subject: 'Collect the keys', parentid: parent('ready'), stackrank: '0|100000:', statecode: 0, owner: 'Petra Svoboda', start: day(0), due: day(0), done: 100 },
    { taskid: 'fitout', subject: 'Fit out the shop', parentid: parent('ready'), stackrank: '0|200000:', statecode: 0, owner: 'Marek Dvorak', start: day(1), due: day(8), done: 70 },
    { taskid: 'signage', subject: 'Put up the signage', parentid: parent('ready'), stackrank: '0|300000:', statecode: 0, owner: 'Marek Dvorak', start: day(9), due: day(11), done: 0 },
    { taskid: 'stock', subject: 'Stock the shelves', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Jana Horak', start: day(12), due: day(18), done: 0 },
    { taskid: 'order', subject: 'Order the first stock', parentid: parent('stock'), stackrank: '0|100000:', statecode: 0, owner: 'Jana Horak', start: day(12), due: day(14), done: 0 },
    { taskid: 'shelves', subject: 'Fill the shelves', parentid: parent('stock'), stackrank: '0|200000:', statecode: 0, owner: 'Jana Horak', start: day(15), due: day(18), done: 0 },
    { taskid: 'open', subject: 'Open the doors', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Petra Svoboda', start: day(19), due: day(25), done: 0 },
    { taskid: 'staff', subject: 'Train the staff', parentid: parent('open'), stackrank: '0|100000:', statecode: 0, owner: 'Petra Svoboda', start: day(19), due: day(23), done: 0 },
    { taskid: 'opening', subject: 'Opening day', parentid: parent('open'), stackrank: '0|200000:', statecode: 0, owner: 'Petra Svoboda', start: null, due: day(25), done: 0 },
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
