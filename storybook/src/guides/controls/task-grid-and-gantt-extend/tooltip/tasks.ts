import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'issuetask', name: '' }]

const STATUSES = [
    { Value: 1, Label: 'Not started', Color: '#8a8886' },
    { Value: 2, Label: 'In progress', Color: '#0078d4' },
    { Value: 3, Label: 'Blocked', Color: '#d13438' },
    { Value: 4, Label: 'Done', Color: '#107c10' },
]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'issuetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'features', subject: 'Write the features', parentid: null, stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(0), due: day(11), done: 70 },
    { taskid: 'cover', subject: 'Cover story', parentid: parent('features'), stackrank: '0|100000:', statecode: 0, status: 4, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(0), due: day(6), done: 100 },
    { taskid: 'interview', subject: 'Chef interview', parentid: parent('features'), stackrank: '0|200000:', statecode: 0, status: 3, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(4), due: day(11), done: 40 },
    { taskid: 'photos', subject: 'Shoot the photos', parentid: null, stackrank: '0|200000:', statecode: 0, status: 2, owner: 'Ama Boateng', reviewer: 'Ben Ellis', start: day(7), due: day(16), done: 20 },
    { taskid: 'studio', subject: 'Food in the studio', parentid: parent('photos'), stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(7), due: day(11), done: 40 },
    { taskid: 'location', subject: 'Portraits on location', parentid: parent('photos'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(14), due: day(16), done: 0 },
    { taskid: 'press', subject: 'Go to press', parentid: null, stackrank: '0|300000:', statecode: 0, status: 1, owner: 'Ben Ellis', reviewer: 'Clara Voss', start: day(17), due: day(25), done: 0 },
    { taskid: 'layout', subject: 'Lay out the pages', parentid: parent('press'), stackrank: '0|100000:', statecode: 0, status: 1, owner: 'Ben Ellis', reviewer: 'Ama Boateng', start: day(17), due: day(22), done: 0 },
    { taskid: 'proofs', subject: 'Check the proofs', parentid: parent('press'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(23), due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 240 },
    { name: 'status', displayName: 'Status', dataType: 'OptionSet', visualSizeFactor: 120, metadata: { OptionSet: STATUSES } },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 120 },
    { name: 'reviewer', displayName: 'Reviewer', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 110 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
