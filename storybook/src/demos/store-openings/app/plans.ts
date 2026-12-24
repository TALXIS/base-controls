import { MemoryTable } from '@talxis/frontend'
import type { ILookupManyColumn, IMemoryLookupManySource, IMemoryLookupManyValues, IMemoryNonWorkingDay, IMemoryTaskChecklistItem, IMemoryTemplate, ITaskDependency } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior } from '@talxis/frontend/data'
import type { IColumn, IRawRecord } from '@talxis/frontend/data'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { STORES } from './stores'

//the columns that make the tree, and the ones the Gantt draws
export const PLAN_FIELD_MAPPING = { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'end', percentComplete: 'percentcomplete' }

//the tasks' own columns, the dates hidden from the grid
export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 250 },
    { name: 'percentcomplete', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'start', displayName: 'Start', dataType: DataTypes.DateAndTimeDateOnly, isHidden: true, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'end', displayName: 'End', dataType: DataTypes.DateAndTimeDateOnly, isHidden: true, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'taskid', displayName: 'ID', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: DataTypes.LookupSimple, isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: DataTypes.WholeNone, isHidden: true },
]

//the modules' columns as a view lists them
const MODULE_COLUMNS: IColumn[] = [
    { name: 'assignedto', displayName: 'Assigned to', dataType: DataTypes.LookupSimple, visualSizeFactor: 120 },
    { name: 'tags', displayName: 'Tags', dataType: DataTypes.LookupSimple, visualSizeFactor: 120 },
    { name: 'checklist__virtual', displayName: 'Checklist', dataType: DataTypes.LookupSimple, visualSizeFactor: 110 },
]

export const PLAN_VIEW_COLUMNS: IColumn[] = [TASK_COLUMNS[0], ...MODULE_COLUMNS, ...TASK_COLUMNS.slice(1)]

const TAGS = [
    { tagid: 'legal', name: 'Legal', color: '#d13438' },
    { tagid: 'design', name: 'Design', color: '#8764b8' },
    { tagid: 'construction', name: 'Construction', color: '#ca5010' },
    { tagid: 'equipment', name: 'Equipment', color: '#038387' },
    { tagid: 'hiring', name: 'Hiring', color: '#0078d4' },
    { tagid: 'marketing', name: 'Marketing', color: '#107c10' },
    { tagid: 'operations', name: 'Operations', color: '#69797e' },
]

//the head office team, and every store's manager
const PEOPLE = ['Nina Berg', 'Paul Weber', 'Amélie Laurent', 'Jonas Peeters', 'Hana Kovač', ...STORES.map(store => store.manager)].map(name => ({ personid: name, name }))

//what the Assigned to and Tags pickers offer, by entity
export const LOOKUP_MANY_SOURCES: { [entityName: string]: IMemoryLookupManySource } = {
    person: {
        records: new MemoryTable<IRawRecord>({ idKey: 'personid', rows: PEOPLE }),
        metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] },
        columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true }],
    },
    tag: {
        records: new MemoryTable<IRawRecord>({ idKey: 'tagid', rows: TAGS }),
        metadata: { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] },
        columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true }, { name: 'color', displayName: 'Colour', dataType: DataTypes.SingleLineText, isHidden: true }],
    },
}

export const LOOKUP_MANY_COLUMNS: { [columnName: string]: ILookupManyColumn } = {
    assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } },
    //each pill in its tag's colour
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

//public holidays in every country the chain opens in
export const HOLIDAYS = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: [
    { id: 'newYear', date: '2025-01-01', description: "New Year's Day", recurrence: 'FREQ=YEARLY' },
    { id: 'labourDay', date: '2025-05-01', description: 'Labour Day', recurrence: 'FREQ=YEARLY' },
    { id: 'christmas', date: '2025-12-25', description: 'Christmas Day', recurrence: 'FREQ=YEARLY' },
] })

interface IStep {
    key: string
    subject: string
    parent?: string
    weeks: [number, number]
    //'manager' stands for the store's own manager
    people: string[]
    tags: string[]
    after?: string
    checklist?: string[]
}

//the standard opening, in weeks before the opening day, negative for weeks after it
const STEPS: IStep[] = [
    { key: 'lease', subject: 'Sign the lease', weeks: [30, 27], people: ['Nina Berg'], tags: ['legal'] },
    { key: 'permits', subject: 'Get the permits', weeks: [26, 20], people: ['Nina Berg', 'manager'], tags: ['legal'], after: 'lease', checklist: ['Building permit', 'Food hygiene licence', 'Signage permit'] },
    { key: 'fitout', subject: 'Fit out the store', weeks: [19, 3], people: ['Paul Weber'], tags: ['construction'] },
    { key: 'design', parent: 'fitout', subject: 'Design the interior', weeks: [19, 16], people: ['Amélie Laurent'], tags: ['design'], after: 'permits' },
    { key: 'counter', parent: 'fitout', subject: 'Build the counter', weeks: [15, 8], people: ['Paul Weber'], tags: ['construction'], after: 'design' },
    { key: 'machines', parent: 'fitout', subject: 'Fit the coffee machines', weeks: [7, 3], people: ['Paul Weber'], tags: ['equipment', 'construction'], after: 'counter', checklist: ['Espresso machines', 'Grinders', 'Water filters'] },
    { key: 'team', subject: 'Hire and train the team', weeks: [10, 1], people: ['manager', 'Hana Kovač'], tags: ['hiring'], checklist: ['Post the jobs', 'Interview the candidates', 'Barista training'] },
    { key: 'launch', subject: 'Plan the opening day', weeks: [6, 0], people: ['manager', 'Jonas Peeters'], tags: ['marketing'], checklist: ['Send the invitations', 'Brief the local press', 'Opening offer'] },
    { key: 'review', subject: 'Review the first month', weeks: [-1, -5], people: ['manager', 'Nina Berg'], tags: ['operations'], after: 'launch', checklist: ['Sales against the forecast', 'Customer feedback', 'Staff rota'] },
]

//From template adds these steps, without dates, under a task named after it
export const STANDARD_OPENING: IMemoryTemplate = {
    id: 'standardOpening',
    name: 'Standard store opening',
    children: STEPS.filter(step => !step.parent).map(step => ({
        data: { subject: step.subject },
        children: STEPS.filter(child => child.parent === step.key).map(child => ({ data: { subject: child.subject } })),
    })),
}

const today = dayjs().startOf('day')

//how far a task has come by today
const getProgress = (start: Dayjs, end: Dayjs) => today.isAfter(end) ? 100 : today.isBefore(start) ? 0 : Math.round(today.diff(start, 'day') / end.diff(start, 'day') * 10) * 10

const person = (name: string) => ({ id: { guid: name }, name, etn: 'person' })

//a tag's pill reads its colour from the reference's data
const tag = (tagid: string) => {
    const { name, color } = TAGS.find(candidate => candidate.tagid === tagid)!
    return { id: { guid: tagid }, name, etn: 'tag', data: { color } }
}

export const PLAN_METADATA = { PrimaryIdAttribute: 'taskid', LogicalName: 'storetask' }
//a table per store keeps the timeline on that store's tasks
export const PLANS: { [storeId: string]: MemoryTable<IRawRecord> } = {}
export const LOOKUP_MANY_VALUES = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId' })
export const CHECKLIST_ITEMS = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id' })
export const DEPENDENCIES = new MemoryTable<ITaskDependency>({ idKey: 'id' })

for (const store of STORES) {
    const opening = dayjs(store.openingdate)
    const taskId = (key: string) => store.storeid + '-' + key
    const tasks = STEPS.map((step, index) => {
        const id = taskId(step.key)
        //from the Monday of its first week to the Friday of its last
        const start = opening.subtract(step.weeks[0], 'week').subtract(5, 'day')
        const end = opening.subtract(step.weeks[1], 'week').subtract(1, 'day')
        const percentcomplete = getProgress(start, end)
        LOOKUP_MANY_VALUES.insert([{ taskId: id, values: { assignedto: step.people.map(name => person(name === 'manager' ? store.manager : name)), tags: step.tags.map(tag) } }])
        if (step.checklist) {
            //ticked as far as the task has come
            CHECKLIST_ITEMS.insert(step.checklist.map((name, item) => ({ id: id + '-' + item, taskId: id, name, isCompleted: item < Math.round(percentcomplete / 100 * step.checklist!.length) })))
        }
        if (step.after) {
            DEPENDENCIES.insert([{ id: taskId(step.after) + '-' + id, predecessorTaskId: taskId(step.after), successorTaskId: id, type: 'finishToStart' }])
        }
        //active (statecode 0), and ranked in the order of the steps
        return { taskid: id, parentid: step.parent ? [{ id: { guid: taskId(step.parent) }, etn: 'storetask' }] : null, stackrank: '0|' + (index + 1) + '00000:', statecode: 0, subject: step.subject, start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD'), percentcomplete }
    })
    PLANS[store.storeid] = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: tasks })
}
