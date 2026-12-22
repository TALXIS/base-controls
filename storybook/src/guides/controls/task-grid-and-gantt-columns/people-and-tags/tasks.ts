import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'campaigntask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'campaigntask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the campaign', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(9) },
    { taskid: 'audience', subject: 'Pick audience', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, due: day(4) },
    { taskid: 'budget', subject: 'Agree the budget', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, due: day(9) },
    { taskid: 'make', subject: 'Make the content', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(23) },
    { taskid: 'video', subject: 'Shoot the video', parentid: parent('make'), stackrank: '0|100000:', statecode: 0, due: day(16) },
    { taskid: 'posts', subject: 'Write the posts', parentid: parent('make'), stackrank: '0|200000:', statecode: 0, due: day(18) },
    { taskid: 'flyers', subject: 'Print the flyers', parentid: parent('make'), stackrank: '0|300000:', statecode: 0, due: day(23) },
    { taskid: 'run', subject: 'Run the campaign', parentid: null, stackrank: '0|300000:', statecode: 0, due: day(35) },
    { taskid: 'launch', subject: 'Go live', parentid: parent('run'), stackrank: '0|100000:', statecode: 0, due: day(28) },
    { taskid: 'report', subject: 'Report on it', parentid: parent('run'), stackrank: '0|200000:', statecode: 0, due: day(35) },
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
