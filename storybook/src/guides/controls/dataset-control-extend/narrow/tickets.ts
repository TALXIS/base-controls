import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const daysFromNow = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: daysFromNow(-20), assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: daysFromNow(-21), assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: daysFromNow(-22), assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: daysFromNow(-24), assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: daysFromNow(-25), assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: daysFromNow(-27), assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: daysFromNow(-28), assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: daysFromNow(-30), assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: daysFromNow(-32), assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: daysFromNow(-33), assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: daysFromNow(-35), assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: daysFromNow(-37), assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: daysFromNow(-40), assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: daysFromNow(-42), assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: daysFromNow(-44), assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: daysFromNow(-47), assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: daysFromNow(-49), assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: daysFromNow(-51), assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
