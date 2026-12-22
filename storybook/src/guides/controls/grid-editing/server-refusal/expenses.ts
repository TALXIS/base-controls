import dayjs from 'dayjs'
import { DataTypes, DateTimeBehavior, IColumn } from '@talxis/frontend/data'

export const MEALS = 3

const daysAgo = (days: number) => dayjs().subtract(days, 'day').format('YYYY-MM-DD')

export const EXPENSE_COLUMNS: IColumn[] = [
    { name: 'description', displayName: 'Expense', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Travel', Color: '#0078d4' },
        { Value: 2, Label: 'Hotel', Color: '#8764b8' },
        { Value: MEALS, Label: 'Meals', Color: '#ca5010' },
        { Value: 4, Label: 'Software', Color: '#038387' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120, metadata: { Behavior: DateTimeBehavior.DateOnly } },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
]

export const EXPENSES = [
    { expenseid: 'x1', description: 'Team lunch', employee: 'Ben Carter', category: MEALS, amount: 138, date: daysAgo(2) },
    { expenseid: 'x2', description: 'Taxi to the airport', employee: 'David Kim', category: 1, amount: 46, date: daysAgo(3) },
    { expenseid: 'x3', description: 'Design tool licence', employee: 'Chloé Martin', category: 4, amount: 54, date: daysAgo(5) },
    { expenseid: 'x4', description: 'Client dinner', employee: 'Anna Novak', category: MEALS, amount: 142, date: daysAgo(8) },
    { expenseid: 'x5', description: 'Hotel in Vienna', employee: 'Anna Novak', category: 2, amount: 240, date: daysAgo(10) },
    { expenseid: 'x6', description: 'Train to Vienna', employee: 'Anna Novak', category: 1, amount: 89, date: daysAgo(11) },
]
