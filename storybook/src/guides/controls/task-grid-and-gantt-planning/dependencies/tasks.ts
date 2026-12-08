import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'movetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'movetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'prepare', subject: 'Prepare the move', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Hana Kral', start: day(0), due: day(4), done: 100 },
    { taskid: 'lease', subject: 'Sign the new lease', parentid: parent('prepare'), stackrank: '0|100000:', statecode: 0, owner: 'Hana Kral', start: day(0), due: day(2), done: 100 },
    { taskid: 'movers', subject: 'Book the movers', parentid: parent('prepare'), stackrank: '0|200000:', statecode: 0, owner: 'Ollie Grant', start: day(3), due: day(4), done: 100 },
    { taskid: 'pack', subject: 'Pack up', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Ollie Grant', start: day(7), due: day(11), done: 45 },
    { taskid: 'desks', subject: 'Pack the desks', parentid: parent('pack'), stackrank: '0|100000:', statecode: 0, owner: 'Ollie Grant', start: day(7), due: day(10), done: 60 },
    { taskid: 'archive', subject: 'Archive old files', parentid: parent('pack'), stackrank: '0|200000:', statecode: 0, owner: 'Hana Kral', start: day(8), due: day(11), done: 30 },
    { taskid: 'movein', subject: 'Move in', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Hana Kral', start: day(14), due: day(21), done: 0 },
    { taskid: 'furniture', subject: 'Move the furniture', parentid: parent('movein'), stackrank: '0|100000:', statecode: 0, owner: 'Ollie Grant', start: day(14), due: day(15), done: 0 },
    { taskid: 'network', subject: 'Set up the network', parentid: parent('movein'), stackrank: '0|200000:', statecode: 0, owner: 'Ravi Patel', start: day(16), due: day(18), done: 0 },
    { taskid: 'firstday', subject: 'First day in the new office', parentid: parent('movein'), stackrank: '0|300000:', statecode: 0, owner: 'Hana Kral', start: null, due: day(21), done: 0 },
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
