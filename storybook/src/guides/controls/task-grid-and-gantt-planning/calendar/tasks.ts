import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'kitchentask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'kitchentask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'strip', subject: 'Strip out', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(0), due: day(4), done: 90 },
    { taskid: 'units', subject: 'Remove the old units', parentid: parent('strip'), stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(0), due: day(2), done: 100 },
    { taskid: 'rewire', subject: 'Rewire the sockets', parentid: parent('strip'), stackrank: '0|200000:', statecode: 0, owner: 'Kim Larsen', start: day(3), due: day(4), done: 80 },
    { taskid: 'fit', subject: 'Fit the kitchen', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: day(7), due: day(18), done: 30 },
    { taskid: 'cabinets', subject: 'Fit the cabinets', parentid: parent('fit'), stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(7), due: day(9), done: 70 },
    { taskid: 'worktops', subject: 'Fit the worktops', parentid: parent('fit'), stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: day(14), due: day(16), done: 0 },
    { taskid: 'tiles', subject: 'Tile the walls', parentid: parent('fit'), stackrank: '0|300000:', statecode: 0, owner: 'Kim Larsen', start: day(17), due: day(18), done: 0 },
    { taskid: 'finish', subject: 'Finish off', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Kim Larsen', start: day(21), due: day(25), done: 0 },
    { taskid: 'paint', subject: 'Paint the walls', parentid: parent('finish'), stackrank: '0|100000:', statecode: 0, owner: 'Kim Larsen', start: day(21), due: day(23), done: 0 },
    { taskid: 'handover', subject: 'Hand over the keys', parentid: parent('finish'), stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: null, due: day(25), done: 0 },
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
