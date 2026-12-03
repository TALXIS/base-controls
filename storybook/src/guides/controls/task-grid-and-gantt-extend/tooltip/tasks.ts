import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/client-libraries'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'webtask', name: '' }]

const STATUSES = [
    { Value: 1, Label: 'Not started', Color: '#8a8886' },
    { Value: 2, Label: 'In progress', Color: '#0078d4' },
    { Value: 3, Label: 'Blocked', Color: '#d13438' },
    { Value: 4, Label: 'Done', Color: '#107c10' },
]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'webtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the site', parentid: null, stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Eva Novak', reviewer: 'Priya Shah', start: day(0), due: day(4), done: 80 },
    { taskid: 'goals', subject: 'Agree the goals', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, status: 4, owner: 'Eva Novak', reviewer: 'Tom Hughes', start: day(0), due: day(1), done: 100 },
    { taskid: 'sitemap', subject: 'Write the sitemap', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, status: 3, owner: 'Tom Hughes', reviewer: 'Eva Novak', start: day(2), due: day(4), done: 60 },
    { taskid: 'design', subject: 'Design the pages', parentid: null, stackrank: '0|200000:', statecode: 0, status: 2, owner: 'Priya Shah', reviewer: 'Eva Novak', start: day(7), due: day(18), done: 20 },
    { taskid: 'home', subject: 'Design the home page', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Priya Shah', reviewer: 'Tom Hughes', start: day(7), due: day(11), done: 40 },
    { taskid: 'products', subject: 'Design the product pages', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Priya Shah', reviewer: 'Tom Hughes', start: day(14), due: day(18), done: 0 },
    { taskid: 'build', subject: 'Build and launch', parentid: null, stackrank: '0|300000:', statecode: 0, status: 1, owner: 'Tom Hughes', reviewer: 'Eva Novak', start: day(21), due: day(32), done: 0 },
    { taskid: 'pages', subject: 'Build the pages', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, status: 1, owner: 'Tom Hughes', reviewer: 'Priya Shah', start: day(21), due: day(29), done: 0 },
    { taskid: 'content', subject: 'Move the content', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Eva Novak', reviewer: 'Priya Shah', start: day(24), due: day(30), done: 0 },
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
