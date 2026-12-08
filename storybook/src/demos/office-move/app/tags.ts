import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const TAG_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] }

export const TAG_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'color', displayName: 'Colour', dataType: 'SingleLine.Text' },
]

export const TAGS: IRawRecord[] = [
    { tagid: 'facilities', name: 'Facilities', color: '#ca5010' },
    { tagid: 'it', name: 'IT', color: '#0078d4' },
    { tagid: 'legal', name: 'Legal', color: '#8764b8' },
    { tagid: 'event', name: 'Event', color: '#107c10' },
]

//a colourful pill takes its colour from the record's color
const tags = (...tagIds: string[]) => tagIds.map(tagId => {
    const tag = TAGS.find(row => row.tagid === tagId)!
    return { id: { guid: tagId }, etn: 'tag', name: tag.name, data: tag }
})

//the kinds of work of each task, by task id
export const TASK_TAGS: { [taskId: string]: ComponentFramework.EntityReference[] } = {
    move: tags('facilities'),
    lease: tags('legal'),
    fitout: tags('facilities'),
    desks: tags('facilities'),
    network: tags('it'),
    paint: tags('facilities'),
    movers: tags('facilities'),
    movein: tags('facilities', 'it'),
    party: tags('event'),
    invites: tags('event'),
    catering: tags('event'),
    opening: tags('event'),
    thanks: tags('event'),
}
