import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'runtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'runtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'route', subject: 'Plan the route', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(0), due: day(9), done: 60 },
    { taskid: 'map', subject: 'Map the 10 km loop', parentid: parent('route'), stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(0), due: day(3), done: 100 },
    { taskid: 'council', subject: 'Ask the council', parentid: parent('route'), stackrank: '0|200000:', statecode: 0, owner: 'Felix Braun', start: day(4), due: day(9), done: 30 },
    { taskid: 'runners', subject: 'Sign up runners', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Felix Braun', start: day(7), due: day(21), done: 20 },
    { taskid: 'signup', subject: 'Open the sign-up page', parentid: parent('runners'), stackrank: '0|100000:', statecode: 0, owner: 'Felix Braun', start: day(7), due: day(9), done: 100 },
    { taskid: 'schools', subject: 'Visit the schools', parentid: parent('runners'), stackrank: '0|200000:', statecode: 0, owner: 'Grace Oduya', start: day(10), due: day(16), done: 0 },
    { taskid: 'bibs', subject: 'Print the bibs', parentid: parent('runners'), stackrank: '0|300000:', statecode: 0, owner: 'Felix Braun', start: day(17), due: day(21), done: 0 },
    { taskid: 'day', subject: 'Race day', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Grace Oduya', start: day(22), due: day(28), done: 0 },
    { taskid: 'marshals', subject: 'Brief the marshals', parentid: parent('day'), stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(22), due: day(25), done: 0 },
    { taskid: 'start', subject: 'Start the race', parentid: parent('day'), stackrank: '0|200000:', statecode: 0, owner: 'Grace Oduya', start: null, due: day(28), done: 0 },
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
