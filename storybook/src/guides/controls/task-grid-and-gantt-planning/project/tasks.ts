import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'apptask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'apptask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'design', subject: 'Design the new screens', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Chloe Martin', start: day(0), due: day(9), done: 80 },
    { taskid: 'flows', subject: 'Sketch the flows', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, owner: 'Chloe Martin', start: day(0), due: day(3), done: 100 },
    { taskid: 'mockups', subject: 'Polish the mock-ups', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, owner: 'Chloe Martin', start: day(4), due: day(9), done: 60 },
    { taskid: 'build', subject: 'Build the release', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Daniel Okafor', start: day(7), due: day(24), done: 20 },
    { taskid: 'ios', subject: 'Build for iOS', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, owner: 'Daniel Okafor', start: day(7), due: day(18), done: 30 },
    { taskid: 'android', subject: 'Build for Android', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, owner: 'Yuki Sato', start: day(9), due: day(21), done: 20 },
    { taskid: 'beta', subject: 'Run the beta', parentid: parent('build'), stackrank: '0|300000:', statecode: 0, owner: 'Yuki Sato', start: day(21), due: day(24), done: 0 },
    { taskid: 'ship', subject: 'Ship it', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Daniel Okafor', start: day(28), due: day(32), done: 0 },
    { taskid: 'review', subject: 'Pass the store review', parentid: parent('ship'), stackrank: '0|100000:', statecode: 0, owner: 'Daniel Okafor', start: day(28), due: day(31), done: 0 },
    { taskid: 'launch', subject: 'Release to the stores', parentid: parent('ship'), stackrank: '0|200000:', statecode: 0, owner: 'Daniel Okafor', start: null, due: day(32), done: 0 },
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
