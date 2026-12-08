import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'
import { friday, monday, thursday, tuesday, wednesday } from './calendar'

//a lookup holds an array with one reference
const parentOf = (taskid: string, name: string) => [{ id: { guid: taskid }, etn: 'officetask', name }]
const MOVE = parentOf('move', 'Move to the new office')
const FIT_OUT = parentOf('fitout', 'Fit out the space')
const PARTY = parentOf('party', 'Plan the opening party')

const STATUS = { notStarted: 1, inProgress: 2, waiting: 3, done: 4 }
const PRIORITY = { low: 0, normal: 1, high: 2 }

//statecode 1 closes a finished task
export const OFFICE_TASKS: IRawRecord[] = [
    { taskid: 'move', subject: 'Move to the new office', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Jana', status: STATUS.inProgress, priority: PRIORITY.high, effort: 90, start: monday(0), due: friday(11), done: 35 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: MOVE, stackrank: '0|100000:', statecode: 1, owner: 'Jana', status: STATUS.done, priority: PRIORITY.high, effort: 6, start: monday(0), due: friday(1), done: 100 },
    { taskid: 'fitout', subject: 'Fit out the space', parentid: MOVE, stackrank: '0|200000:', statecode: 0, owner: 'Tomáš', status: STATUS.inProgress, priority: PRIORITY.normal, effort: 64, start: monday(2), due: friday(7), done: 45 },
    { taskid: 'desks', subject: 'Order desks and chairs', parentid: FIT_OUT, stackrank: '0|100000:', statecode: 1, owner: 'Petra', status: STATUS.done, priority: PRIORITY.normal, effort: 8, start: monday(2), due: friday(3), done: 100 },
    { taskid: 'network', subject: 'Install the network', parentid: FIT_OUT, stackrank: '0|200000:', statecode: 0, owner: 'Martin', status: STATUS.inProgress, priority: PRIORITY.high, effort: 24, start: monday(4), due: friday(6), done: 25 },
    { taskid: 'paint', subject: 'Paint the walls', parentid: FIT_OUT, stackrank: '0|300000:', statecode: 0, owner: 'Tomáš', status: STATUS.notStarted, priority: PRIORITY.low, effort: 32, start: monday(5), due: friday(7), done: 0 },
    { taskid: 'movers', subject: 'Book the movers', parentid: MOVE, stackrank: '0|300000:', statecode: 0, owner: 'Tomáš', status: STATUS.waiting, priority: PRIORITY.normal, effort: 4, start: monday(8), due: friday(8), done: 0 },
    { taskid: 'movein', subject: 'Move in', parentid: MOVE, stackrank: '0|400000:', statecode: 0, owner: 'Jana', status: STATUS.notStarted, priority: PRIORITY.high, effort: 16, start: monday(11), due: friday(11), done: 0 },
    { taskid: 'party', subject: 'Plan the opening party', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.normal, effort: 9, start: wednesday(12), due: tuesday(14), done: 0 },
    { taskid: 'invites', subject: 'Send the invitations', parentid: PARTY, stackrank: '0|100000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.normal, effort: 3, start: wednesday(12), due: friday(12), done: 0 },
    { taskid: 'catering', subject: 'Order the catering', parentid: PARTY, stackrank: '0|200000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.low, effort: 4, start: monday(13), due: thursday(13), done: 0 },
    //a due date without a start draws a milestone
    { taskid: 'opening', subject: 'Opening party', parentid: PARTY, stackrank: '0|300000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.high, effort: 0, start: null, due: friday(13), done: 0 },
    { taskid: 'thanks', subject: 'Thank the guests', parentid: PARTY, stackrank: '0|400000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.low, effort: 2, start: monday(14), due: tuesday(14), done: 0 },
]

//hidden columns are there to add with Edit columns
export const OFFICE_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 110 },
    {
        name: 'status', displayName: 'Status', dataType: 'OptionSet', visualSizeFactor: 130,
        metadata: { OptionSet: [
            { Value: STATUS.notStarted, Label: 'Not started', Color: '#8a8886' },
            { Value: STATUS.inProgress, Label: 'In progress', Color: '#0078d4' },
            { Value: STATUS.waiting, Label: 'Waiting', Color: '#c19c00' },
            { Value: STATUS.done, Label: 'Done', Color: '#107c10' },
        ] },
    },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 140 },
    {
        name: 'priority', displayName: 'Priority', dataType: 'OptionSet', visualSizeFactor: 110, isHidden: true,
        metadata: { OptionSet: [
            { Value: PRIORITY.low, Label: 'Low', Color: '#69797e' },
            { Value: PRIORITY.normal, Label: 'Normal', Color: '#0078d4' },
            { Value: PRIORITY.high, Label: 'High', Color: '#d13438' },
        ] },
    },
    { name: 'effort', displayName: 'Effort (h)', dataType: 'Decimal', visualSizeFactor: 110, isHidden: true },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

export const OFFICE_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'officetask' }
