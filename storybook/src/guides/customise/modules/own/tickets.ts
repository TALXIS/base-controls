import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const RESOLVED = 3
const CLOSED = 4

const STATUSES = [
    { Value: 1, Label: 'New', Color: '#0078d4' },
    { Value: 2, Label: 'Open', Color: '#c19c00' },
    { Value: RESOLVED, Label: 'Resolved', Color: '#107c10' },
    { Value: CLOSED, Label: 'Closed', Color: '#605e5c' },
]

const PRIORITIES = [
    { Value: 1, Label: 'High', Color: '#d13438' },
    { Value: 2, Label: 'Normal', Color: '#0078d4' },
    { Value: 3, Label: 'Low', Color: '#605e5c' },
]

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 230 },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, metadata: { OptionSet: PRIORITIES }, visualSizeFactor: 100 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'agent', displayName: 'Agent', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const TICKETS = [
    { id: 'k1', subject: 'Printer offline on floor 3', priority: 2, status: 2, agent: 'Omar Haddad', opened: daysAgo(1) },
    { id: 'k2', subject: 'VPN drops every hour', priority: 1, status: CLOSED, agent: 'Sofia Rossi', opened: daysAgo(9) },
    { id: 'k3', subject: 'New laptop for Jana', priority: 3, status: 1, agent: 'Omar Haddad', opened: daysAgo(0) },
    { id: 'k4', subject: 'Shared mailbox is full', priority: 2, status: RESOLVED, agent: 'Kenji Mori', opened: daysAgo(4) },
    { id: 'k5', subject: 'Badge reader at the gate', priority: 1, status: 2, agent: 'Sofia Rossi', opened: daysAgo(2) },
]

export const isDone = (ticket: IRecord) => [RESOLVED, CLOSED].includes(Number(ticket.getValue('status')))

export const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'subject', LogicalName: 'ticket' },
    }),
})
