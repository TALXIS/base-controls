import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
export const PLAN_START = dayjs().startOf('week').add(1, 'day').subtract(1, 'week').format('YYYY-MM-DD')
const day = (offset: number) => dayjs(PLAN_START).add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'roadtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'roadtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'survey', subject: 'Survey', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ivan Petrov', start: day(0), due: day(4), done: 100 },
    { taskid: 'traffic', subject: 'Diversions', parentid: parent('survey'), stackrank: '0|100000:', statecode: 0, owner: 'Ivan Petrov', start: day(0), due: day(2), done: 100 },
    { taskid: 'notices', subject: 'Notices', parentid: parent('survey'), stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(3), due: day(4), done: 100 },
    { taskid: 'dig', subject: 'Digging', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(7), due: day(18), done: 40 },
    { taskid: 'north', subject: 'North lane', parentid: parent('dig'), stackrank: '0|100000:', statecode: 0, owner: 'Mona Haddad', start: day(7), due: day(11), done: 80 },
    { taskid: 'south', subject: 'South lane', parentid: parent('dig'), stackrank: '0|200000:', statecode: 0, owner: 'Pete Walsh', start: day(14), due: day(18), done: 0 },
    { taskid: 'lay', subject: 'New surface', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Pete Walsh', start: day(21), due: day(32), done: 0 },
    { taskid: 'asphalt', subject: 'Asphalt', parentid: parent('lay'), stackrank: '0|100000:', statecode: 0, owner: 'Pete Walsh', start: day(21), due: day(28), done: 0 },
    { taskid: 'lines', subject: 'White lines', parentid: parent('lay'), stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(29), due: day(32), done: 0 },
    { taskid: 'reopen', subject: 'Reopen road', parentid: parent('lay'), stackrank: '0|300000:', statecode: 0, owner: 'Ivan Petrov', start: null, due: day(32), done: 0 },
]

//without it a date shows as the day before west of Greenwich
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 190 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', isHidden: true, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', isHidden: true, metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', isHidden: true, metadata: DATE_ONLY },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
