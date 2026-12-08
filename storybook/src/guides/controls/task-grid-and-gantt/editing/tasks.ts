import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'shoottask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'shoottask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the shoot', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Mia Rossi', start: day(0), due: day(4), done: 70 },
    { taskid: 'brief', subject: 'Write the brief', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, owner: 'Mia Rossi', start: day(0), due: day(1), done: 100 },
    { taskid: 'studio', subject: 'Book the studio', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, owner: 'Jonas Weber', start: day(2), due: day(4), done: 50 },
    { taskid: 'cast', subject: 'Cast the models', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Ana Lima', start: day(7), due: day(11), done: 30 },
    { taskid: 'agencies', subject: 'Call the agencies', parentid: parent('cast'), stackrank: '0|100000:', statecode: 0, owner: 'Ana Lima', start: day(7), due: day(8), done: 60 },
    { taskid: 'fittings', subject: 'Run the fittings', parentid: parent('cast'), stackrank: '0|200000:', statecode: 0, owner: 'Ana Lima', start: day(9), due: day(11), done: 0 },
    { taskid: 'shoot', subject: 'Shoot and edit', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Jonas Weber', start: day(14), due: day(25), done: 0 },
    { taskid: 'photos', subject: 'Shoot the spring range', parentid: parent('shoot'), stackrank: '0|100000:', statecode: 0, owner: 'Jonas Weber', start: day(14), due: day(16), done: 0 },
    { taskid: 'retouch', subject: 'Retouch the photos', parentid: parent('shoot'), stackrank: '0|200000:', statecode: 0, owner: 'Mia Rossi', start: day(17), due: day(23), done: 0 },
    { taskid: 'print', subject: 'Send to print', parentid: parent('shoot'), stackrank: '0|300000:', statecode: 0, owner: 'Mia Rossi', start: null, due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Photographer', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
