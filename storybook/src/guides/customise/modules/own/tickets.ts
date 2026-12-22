import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/frontend/data'

const CLOSED = 3

const STATUSES = [
    { Value: 1, Label: 'New', Color: '#0078d4' },
    { Value: 2, Label: 'Open', Color: '#c19c00' },
    { Value: CLOSED, Label: 'Closed', Color: '#605e5c' },
]

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Ticket', dataType: DataTypes.SingleLineText, visualSizeFactor: 210 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 100 },
    { name: 'agent', displayName: 'Agent', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
]

const TICKETS = [
    { id: 'k1', subject: 'Printer offline on floor 3', status: 2, agent: 'Omar Haddad' },
    { id: 'k2', subject: 'VPN drops every hour', status: CLOSED, agent: 'Sofia Rossi' },
    { id: 'k3', subject: 'New laptop for Jana', status: 1, agent: 'Omar Haddad' },
    { id: 'k4', subject: 'Shared mailbox is full', status: CLOSED, agent: 'Kenji Mori' },
    { id: 'k5', subject: 'Badge reader at the gate', status: 2, agent: 'Sofia Rossi' },
]

export const isClosed = (ticket: IRecord) => Number(ticket.getValue('status')) === CLOSED

export const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'subject', LogicalName: 'ticket' },
    }),
})
