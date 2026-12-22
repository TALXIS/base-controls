import dayjs from 'dayjs'
import { DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/frontend/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'uxtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'uxtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'research', subject: 'Research', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Maya Cohen', start: day(0), due: day(9), done: 60 },
    { taskid: 'analytics', subject: 'Read the data', parentid: parent('research'), stackrank: '0|100000:', statecode: 0, owner: 'Maya Cohen', start: day(0), due: day(3), done: 100 },
    { taskid: 'interviews', subject: 'Interviews', parentid: parent('research'), stackrank: '0|200000:', statecode: 0, owner: 'Arjun Rao', start: day(4), due: day(9), done: 40 },
    { taskid: 'redesign', subject: 'New checkout', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Arjun Rao', start: day(10), due: day(21), done: 0 },
    { taskid: 'wireframes', subject: 'Draw wireframes', parentid: parent('redesign'), stackrank: '0|100000:', statecode: 0, owner: 'Arjun Rao', start: day(10), due: day(14), done: 0 },
    { taskid: 'prototype', subject: 'Build a prototype', parentid: parent('redesign'), stackrank: '0|200000:', statecode: 0, owner: 'Maya Cohen', start: day(15), due: day(21), done: 0 },
]

//without it a date shows as the day before west of Greenwich
const DATE_ONLY = { Behavior: DateTimeBehavior.DateOnly }

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 190 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 120 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: DATE_ONLY },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 100, metadata: DATE_ONLY },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
