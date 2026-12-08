import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'launchtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'launchtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'product', subject: 'Finish the product', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(0), due: day(11), done: 70 },
    { taskid: 'firmware', subject: 'Freeze the firmware', parentid: parent('product'), stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(0), due: day(6), done: 100 },
    { taskid: 'packaging', subject: 'Approve the packaging', parentid: parent('product'), stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: day(7), due: day(11), done: 40 },
    { taskid: 'market', subject: 'Tell the market', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: day(14), due: day(25), done: 0 },
    { taskid: 'reviews', subject: 'Send review units', parentid: parent('market'), stackrank: '0|100000:', statecode: 0, owner: 'Elif Demir', start: day(14), due: day(18), done: 0 },
    { taskid: 'press', subject: 'Write the press release', parentid: parent('market'), stackrank: '0|200000:', statecode: 0, owner: 'Noah Berg', start: null, due: null, done: 0 },
    { taskid: 'ads', subject: 'Run the launch ads', parentid: parent('market'), stackrank: '0|300000:', statecode: 0, owner: 'Elif Demir', start: day(21), due: day(25), done: 0 },
    { taskid: 'ship', subject: 'Ship to stores', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Noah Berg', start: day(21), due: day(28), done: 0 },
    { taskid: 'stores', subject: 'Stock the partner stores', parentid: parent('ship'), stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(21), due: day(27), done: 0 },
    { taskid: 'golive', subject: 'Launch day', parentid: parent('ship'), stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: null, due: day(28), done: 0 },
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
