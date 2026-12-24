import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'hoteltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'hoteltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'rooms', subject: 'Get rooms ready', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Hana Sato', due: day(11) },
    { taskid: 'beds', subject: 'Make the beds', parentid: parent('rooms'), stackrank: '0|100000:', statecode: 0, owner: 'Hana Sato', due: day(8) },
    { taskid: 'minibar', subject: 'Stock minibars', parentid: parent('rooms'), stackrank: '0|200000:', statecode: 0, owner: 'Luis Ortega', due: day(11) },
    { taskid: 'front', subject: 'Open front desk', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Freya Lund', due: day(18) },
    { taskid: 'booking', subject: 'Set up booking', parentid: parent('front'), stackrank: '0|100000:', statecode: 0, owner: 'Freya Lund', due: day(15) },
    { taskid: 'staff', subject: 'Train reception', parentid: parent('front'), stackrank: '0|200000:', statecode: 0, owner: 'Luis Ortega', due: day(18) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text' },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
