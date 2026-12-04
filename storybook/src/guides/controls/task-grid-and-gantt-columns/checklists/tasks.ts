import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/client-libraries'

const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'webtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'webtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the site', parentid: null, stackrank: '0|100000:', statecode: 0, due: '2026-03-06' },
    { taskid: 'goals', subject: 'Agree the goals', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, due: '2026-02-27' },
    { taskid: 'sitemap', subject: 'Write the sitemap', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, due: '2026-03-06' },
    { taskid: 'build', subject: 'Build and launch', parentid: null, stackrank: '0|200000:', statecode: 0, due: '2026-04-17' },
    { taskid: 'pages', subject: 'Build the pages', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, due: '2026-04-10' },
    { taskid: 'launch', subject: 'Go live', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, due: '2026-04-17' },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
