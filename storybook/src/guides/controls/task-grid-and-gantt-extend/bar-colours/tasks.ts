import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'festivaltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'festivaltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'site', subject: 'Book the site', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ines Moreau', start: day(0), due: day(6), done: 100 },
    { taskid: 'permit', subject: 'Get the permit', parentid: parent('site'), stackrank: '0|100000:', statecode: 0, owner: 'Ines Moreau', start: day(0), due: day(3), done: 100 },
    { taskid: 'stage', subject: 'Hire the stage', parentid: parent('site'), stackrank: '0|200000:', statecode: 0, owner: 'Karl Jensen', start: day(3), due: day(6), done: 100 },
    { taskid: 'acts', subject: 'Line up the acts', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Karl Jensen', start: day(4), due: day(15), done: 50 },
    { taskid: 'headliner', subject: 'Sign the headliner', parentid: parent('acts'), stackrank: '0|100000:', statecode: 0, owner: 'Karl Jensen', start: day(4), due: day(8), done: 80 },
    { taskid: 'local', subject: 'Book the local bands', parentid: parent('acts'), stackrank: '0|200000:', statecode: 0, owner: 'Ines Moreau', start: day(7), due: day(10), done: 60 },
    { taskid: 'food', subject: 'Choose the food trucks', parentid: parent('acts'), stackrank: '0|300000:', statecode: 0, owner: 'Ines Moreau', start: day(12), due: day(15), done: 0 },
    { taskid: 'tickets', subject: 'Sell the tickets', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Lucy Park', start: day(9), due: day(25), done: 10 },
    { taskid: 'site2', subject: 'Open the ticket shop', parentid: parent('tickets'), stackrank: '0|100000:', statecode: 0, owner: 'Lucy Park', start: day(9), due: day(10), done: 40 },
    { taskid: 'posters', subject: 'Put up the posters', parentid: parent('tickets'), stackrank: '0|200000:', statecode: 0, owner: 'Lucy Park', start: day(14), due: day(25), done: 0 },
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
