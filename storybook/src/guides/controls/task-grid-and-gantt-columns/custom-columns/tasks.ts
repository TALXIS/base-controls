import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'fairtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'fairtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'stand', subject: 'Build the stand', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(18) },
    { taskid: 'design', subject: 'Design the stand', parentid: parent('stand'), stackrank: '0|100000:', statecode: 0, due: day(8) },
    { taskid: 'carpentry', subject: 'Build the walls', parentid: parent('stand'), stackrank: '0|200000:', statecode: 0, due: day(15) },
    { taskid: 'screens', subject: 'Hire the screens', parentid: parent('stand'), stackrank: '0|300000:', statecode: 0, due: day(18) },
    { taskid: 'show', subject: 'Run the show', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(25) },
    { taskid: 'brochures', subject: 'Print brochures', parentid: parent('show'), stackrank: '0|100000:', statecode: 0, due: day(21) },
    { taskid: 'staff', subject: 'Staff the stand', parentid: parent('show'), stackrank: '0|200000:', statecode: 0, due: day(25) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    //without the behaviour a date shows as the day before west of Greenwich
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
