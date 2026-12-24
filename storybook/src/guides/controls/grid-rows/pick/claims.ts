import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const daysAgo = (days: number) => dayjs().subtract(days, 'day').format('YYYY-MM-DD')

const CLAIM_COLUMNS: IColumn[] = [
    { name: 'description', displayName: 'Expense', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'receipt', displayName: 'Receipt', dataType: DataTypes.TwoOptions, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 0, Label: 'Missing', Color: '#d13438' },
        { Value: 1, Label: 'Attached', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
]

const CLAIMS = [
    { claimid: 'c1', description: 'Train to Vienna', employee: 'Anna Novak', receipt: true, amount: 89, date: daysAgo(11) },
    { claimid: 'c2', description: 'Hotel in Vienna', employee: 'Anna Novak', receipt: true, amount: 240, date: daysAgo(10) },
    { claimid: 'c3', description: 'Taxi to the airport', employee: 'David Kim', receipt: false, amount: 46, date: daysAgo(8) },
    { claimid: 'c4', description: 'Client dinner', employee: 'Ben Carter', receipt: true, amount: 142, date: daysAgo(6) },
    { claimid: 'c5', description: 'Design tool licence', employee: 'Chloé Martin', receipt: true, amount: 54, date: daysAgo(5) },
    { claimid: 'c6', description: 'Parking', employee: 'David Kim', receipt: false, amount: 18, date: daysAgo(3) },
    { claimid: 'c7', description: 'Team lunch', employee: 'Ben Carter', receipt: true, amount: 138, date: daysAgo(2) },
]

export const createClaimsProvider = () => new MemoryDataProvider({
    dataSource: CLAIMS,
    metadata: { PrimaryIdAttribute: 'claimid', PrimaryNameAttribute: 'description', LogicalName: 'expenseclaim' },
    columns: CLAIM_COLUMNS,
})
