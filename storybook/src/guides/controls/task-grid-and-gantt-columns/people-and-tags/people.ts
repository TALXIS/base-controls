import type { IMemoryLookupManyValues } from '@talxis/base-controls'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const PEOPLE: IRawRecord[] = [
    { personid: 'alba', name: 'Alba Reyes' },
    { personid: 'finn', name: 'Finn Walker' },
    { personid: 'mei', name: 'Mei Tanaka' },
    { personid: 'omar', name: 'Omar Haddad' },
    { personid: 'sofia', name: 'Sofia Rossi' },
]

export const PERSON_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] }
export const PERSON_COLUMNS: IColumn[] = [{ name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true }]

export const TAGS: IRawRecord[] = [
    { tagid: 'video', name: 'Video', color: '#8764b8' },
    { tagid: 'social', name: 'Social', color: '#0078d4' },
    { tagid: 'print', name: 'Print', color: '#ca5010' },
    { tagid: 'budget', name: 'Budget', color: '#107c10' },
    { tagid: 'urgent', name: 'Urgent', color: '#d13438' },
]

export const TAG_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] }
export const TAG_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'color', displayName: 'Colour', dataType: 'SingleLine.Text' },
]

//a reference carries its record as data, which the pill takes its colour from
const references = (etn: string, rows: IRawRecord[], idKey: string) => (...ids: string[]) => ids.map(id => {
    const row = rows.find(candidate => candidate[idKey] === id)!
    return { id: { guid: id }, etn, name: row.name, data: row }
})
const people = references('person', PEOPLE, 'personid')
const tags = references('tag', TAGS, 'tagid')

export const VALUES: IMemoryLookupManyValues[] = [
    { taskId: 'plan', values: { assignedto: people('alba', 'finn'), tags: tags('budget') } },
    { taskId: 'audience', values: { assignedto: people('alba'), tags: tags('social') } },
    { taskId: 'budget', values: { assignedto: people('finn'), tags: tags('budget', 'urgent') } },
    { taskId: 'make', values: { assignedto: people('mei', 'omar', 'sofia'), tags: tags('video', 'print') } },
    { taskId: 'video', values: { assignedto: people('mei', 'omar'), tags: tags('video') } },
    { taskId: 'posts', values: { assignedto: people('sofia'), tags: tags('social') } },
    { taskId: 'flyers', values: { assignedto: people('omar'), tags: tags('print') } },
    { taskId: 'run', values: { assignedto: people('alba'), tags: tags('social', 'video') } },
    { taskId: 'launch', values: { assignedto: people('alba', 'mei', 'sofia', 'finn'), tags: tags('social', 'urgent') } },
    { taskId: 'report', values: { assignedto: people('finn'), tags: tags('budget') } },
]
