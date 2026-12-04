import type { IMemoryLookupManyValues } from '@talxis/base-controls'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/client-libraries'

export const PEOPLE: IRawRecord[] = [
    { personid: 'eva', name: 'Eva Novak' },
    { personid: 'tom', name: 'Tom Hughes' },
    { personid: 'priya', name: 'Priya Shah' },
    { personid: 'sam', name: 'Sam Lee' },
    { personid: 'lena', name: 'Lena Fischer' },
]

export const PERSON_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] }
export const PERSON_COLUMNS: IColumn[] = [{ name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true }]

export const TAGS: IRawRecord[] = [
    { tagid: 'design', name: 'Design', color: '#8764b8' },
    { tagid: 'content', name: 'Content', color: '#ca5010' },
    { tagid: 'dev', name: 'Development', color: '#0078d4' },
    { tagid: 'marketing', name: 'Marketing', color: '#107c10' },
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
    { taskId: 'plan', values: { assignedto: people('eva'), tags: tags('marketing') } },
    { taskId: 'goals', values: { assignedto: people('eva', 'tom'), tags: tags('marketing') } },
    { taskId: 'sitemap', values: { assignedto: people('tom'), tags: tags('content') } },
    { taskId: 'design', values: { assignedto: people('priya'), tags: tags('design') } },
    { taskId: 'home', values: { assignedto: people('priya', 'lena'), tags: tags('design') } },
    { taskId: 'products', values: { assignedto: people('priya'), tags: tags('design', 'content') } },
    { taskId: 'build', values: { assignedto: people('tom'), tags: tags('dev') } },
    { taskId: 'pages', values: { assignedto: people('tom', 'sam'), tags: tags('dev') } },
    { taskId: 'content', values: { assignedto: people('eva', 'lena'), tags: tags('content') } },
    { taskId: 'launch', values: { assignedto: people('tom', 'eva', 'priya', 'sam'), tags: tags('dev', 'marketing') } },
]
