import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const PERSON_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] }

export const PERSON_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'initials', displayName: 'Initials', dataType: 'SingleLine.Text' },
]

export const PEOPLE: IRawRecord[] = [
    { personid: 'jana', name: 'Jana Nováková', initials: 'JN' },
    { personid: 'tomas', name: 'Tomáš Dvořák', initials: 'TD' },
    { personid: 'petra', name: 'Petra Svobodová', initials: 'PS' },
    { personid: 'martin', name: 'Martin Černý', initials: 'MČ' },
    { personid: 'lucie', name: 'Lucie Králová', initials: 'LK' },
]

//a reference carries its record as data
const people = (...personIds: string[]) => personIds.map(personId => {
    const person = PEOPLE.find(row => row.personid === personId)!
    return { id: { guid: personId }, etn: 'person', name: person.name, data: person }
})

//who works on each task, by task id
export const ASSIGNMENTS: { [taskId: string]: ComponentFramework.EntityReference[] } = {
    move: people('jana'),
    lease: people('jana'),
    fitout: people('tomas'),
    desks: people('petra'),
    network: people('martin'),
    paint: people('tomas'),
    movers: people('tomas'),
    movein: people('jana', 'tomas'),
    party: people('lucie'),
    invites: people('lucie'),
    catering: people('lucie', 'petra'),
    opening: people('jana', 'tomas', 'petra', 'martin', 'lucie'),
    thanks: people('lucie'),
}
