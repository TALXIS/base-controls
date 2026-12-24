import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, IColumn, MemoryDataProvider } from '@talxis/frontend/data'

const CATEGORIES = [
    { Value: 1, Label: 'Travel', Color: '#0078d4' },
    { Value: 2, Label: 'Hotel', Color: '#8764b8' },
    { Value: 3, Label: 'Meals', Color: '#ca5010' },
    { Value: 4, Label: 'Software', Color: '#038387' },
]

const COLUMNS: IColumn[] = [
    { name: 'expense', displayName: 'Expense', dataType: DataTypes.SingleLineText, visualSizeFactor: 220 },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 110 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly }, visualSizeFactor: 110 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const EXPENSES = [
    { id: 'x1', expense: 'Flight to the Lisbon summit', employee: 'Hana Svoboda', category: 1, date: daysAgo(14), amount: 1380 },
    { id: 'x2', expense: 'Three nights in Lisbon', employee: 'Hana Svoboda', category: 2, date: daysAgo(12), amount: 1120 },
    { id: 'x3', expense: 'Team dinner after the launch', employee: 'Arjun Patel', category: 3, date: daysAgo(8), amount: 640 },
    { id: 'x4', expense: 'Design tool licences', employee: 'Clara Weiss', category: 4, date: daysAgo(5), amount: 1250 },
    { id: 'x5', expense: 'Train to the Vienna client', employee: 'Arjun Patel', category: 1, date: daysAgo(2), amount: 480 },
]

export const loadExpenses = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EXPENSES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'expense', LogicalName: 'expense' },
    }),
})
