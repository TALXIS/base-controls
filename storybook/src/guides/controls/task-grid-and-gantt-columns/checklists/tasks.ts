import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'hoteltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'hoteltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'rooms', subject: 'Get the rooms ready', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(11) },
    { taskid: 'beds', subject: 'Make up the beds', parentid: parent('rooms'), stackrank: '0|100000:', statecode: 0, due: day(8) },
    { taskid: 'minibar', subject: 'Stock the minibars', parentid: parent('rooms'), stackrank: '0|200000:', statecode: 0, due: day(11) },
    { taskid: 'front', subject: 'Open the front desk', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(18) },
    { taskid: 'booking', subject: 'Set up the booking system', parentid: parent('front'), stackrank: '0|100000:', statecode: 0, due: day(15) },
    { taskid: 'staff', subject: 'Train the reception staff', parentid: parent('front'), stackrank: '0|200000:', statecode: 0, due: day(18) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
