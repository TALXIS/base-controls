import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn, IRecord, IRecordSaveOperationResult } from '@talxis/frontend/data'
import dayjs from 'dayjs'

const NEW = 1
const IN_PROGRESS = 2
const WAITING = 3
const SOLVED = 4

const STATUSES = [
    { Value: NEW, Label: 'New', Color: '#8764b8' },
    { Value: IN_PROGRESS, Label: 'In progress', Color: '#0078d4' },
    { Value: WAITING, Label: 'Waiting for the customer', Color: '#c19c00' },
    { Value: SOLVED, Label: 'Solved', Color: '#107c10' },
]

const LOW = 1
const NORMAL = 2
const URGENT = 3

const PRIORITIES = [
    { Value: LOW, Label: 'Low', Color: '#69797e' },
    { Value: NORMAL, Label: 'Normal', Color: '#0078d4' },
    { Value: URGENT, Label: 'Urgent', Color: '#d13438' },
]

const AGENTS = ['Ellie Ward', 'Ravi Patel', 'Finn Cole'].map((name, index) => ({ Value: index + 1, Label: name, Color: '' }))

export const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 240, metadata: { RequiredLevel: 2 } },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 100, metadata: { OptionSet: PRIORITIES } },
    { name: 'due', displayName: 'Answer by', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'agent', displayName: 'Agent', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: AGENTS } },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 190, metadata: { OptionSet: STATUSES } },
    { name: 'description', displayName: 'What happened', dataType: DataTypes.Multiple, isHidden: true },
    { name: 'solution', displayName: 'What solved it', dataType: DataTypes.Multiple, isHidden: true },
]

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

const TICKETS = [
    { ticketid: 't1', subject: 'Nobody can print on floor 2', customer: 'Contoso', priority: URGENT, due: inDays(0), agent: null, status: NEW, description: 'Both printers have shown "Offline" since this morning.', solution: '' },
    { ticketid: 't2', subject: 'Second screen stays black', customer: 'Litware', priority: NORMAL, due: inDays(2), agent: null, status: NEW, description: 'It worked before the laptop was updated.', solution: '' },
    { ticketid: 't3', subject: 'New starter needs a laptop', customer: 'Fabrikam', priority: LOW, due: inDays(6), agent: null, status: NEW, description: 'Starts on the first of the month, in the sales team.', solution: '' },
    { ticketid: 't4', subject: 'Email arrives an hour late', customer: 'Northwind', priority: URGENT, due: inDays(0), agent: 1, status: IN_PROGRESS, description: 'Only messages from outside the company.', solution: '' },
    { ticketid: 't5', subject: 'Shared calendar is empty', customer: 'Tailspin Toys', priority: NORMAL, due: inDays(1), agent: 2, status: IN_PROGRESS, description: 'The whole team sees no meetings after Friday.', solution: '' },
    { ticketid: 't6', subject: 'VPN drops every hour', customer: 'Proseware', priority: NORMAL, due: inDays(1), agent: 3, status: WAITING, description: 'Only when working from home.', solution: '' },
    { ticketid: 't7', subject: 'Password reset fails', customer: 'Contoso', priority: LOW, due: inDays(3), agent: 1, status: WAITING, description: 'The link in the message is out of date.', solution: '' },
    { ticketid: 't8', subject: 'Phone does not ring', customer: 'Woodgrove Bank', priority: NORMAL, due: inDays(-1), agent: 2, status: SOLVED, description: 'Calls go straight to voicemail.', solution: 'Turned off "Do not disturb".' },
]

//stands in for your API, which may refuse a save
class TicketsProvider extends MemoryDataProvider {
    public async onRecordSave(ticket: IRecord): Promise<IRecordSaveOperationResult> {
        if (Number(ticket.getValue('status')) === SOLVED && !ticket.getValue('solution')) {
            return { recordId: ticket.getRecordId(), success: false, fields: [], errors: [{ message: 'Write down what solved it before you close the ticket.' }] }
        }
        return super.onRecordSave(ticket)
    }
}

export const createTicketsProvider = () => new TicketsProvider({
    dataSource: TICKETS,
    columns: COLUMNS,
    metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'subject', LogicalName: 'ticket', QuickFindColumns: ['subject', 'customer'] },
})
