import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

export const TEAM = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim']

const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#0078d4' },
        { Value: 3, Label: 'Low', Color: '#605e5c' },
    ] } },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in', customer: 'Contoso', priority: 1, assignee: null },
    { ticketid: 't2', title: 'Invoice sent twice', customer: 'Fabrikam', priority: 2, assignee: 'Anna Novak' },
    { ticketid: 't3', title: 'Export is slow', customer: 'Northwind Traders', priority: 3, assignee: 'Ben Carter' },
    { ticketid: 't4', title: 'Wrong VAT rate', customer: 'Litware', priority: 1, assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'New user account', customer: 'Tailspin Toys', priority: 2, assignee: 'Chloé Martin' },
    { ticketid: 't6', title: 'Report shows no data', customer: 'Woodgrove Bank', priority: 2, assignee: 'Ben Carter' },
]

export const createTicketsProvider = () => new MemoryDataProvider({
    dataSource: TICKETS,
    metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket' },
    columns: TICKET_COLUMNS,
})
