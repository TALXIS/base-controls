import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const EXPENSE_COLUMNS: IColumn[] = [
    { name: 'description', displayName: 'Expense', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Travel', Color: '#0078d4' },
        { Value: 2, Label: 'Hotel', Color: '#8764b8' },
        { Value: 3, Label: 'Meals', Color: '#ca5010' },
        { Value: 4, Label: 'Software', Color: '#038387' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const EXPENSES = [
    { expenseid: 'x1', description: 'Train to Vienna', employee: 'Anna Novak', category: 1, amount: 89, date: '2026-11-18' },
    { expenseid: 'x2', description: 'Hotel in Vienna, 2 nights', employee: 'Anna Novak', category: 2, amount: 640, date: '2026-11-19' },
    { expenseid: 'x3', description: 'Client dinner', employee: 'Ben Carter', category: 3, amount: 142, date: '2026-11-21' },
    { expenseid: 'x4', description: 'Design tool licence', employee: 'Chloé Martin', category: 4, amount: 54, date: '2026-11-24' },
    { expenseid: 'x5', description: 'Taxi to the airport', employee: 'David Kim', category: 1, amount: 46, date: '2026-11-26' },
    { expenseid: 'x6', description: 'Team lunch', employee: 'Ben Carter', category: 3, amount: 138, date: '2026-11-27' },
]

const MEAL_LIMIT = 150
const HOTEL_NIGHT_LIMIT = 250

//stands in for your API, which checks each claim against the expense policy
class ExpensesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 600))
        const amount = Number(record.getValue('amount'))
        const category = Number(record.getValue('category'))
        if (category === 3 && amount > MEAL_LIMIT) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'amount', message: `Meals are paid up to ${record.getDataProvider().getFormatting().formatCurrency(MEAL_LIMIT, 2)}. Ask your manager to approve the rest.` }] }
        }
        if (category === 2 && amount > HOTEL_NIGHT_LIMIT * 2) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ message: 'Hotels over $250 a night need a booking made through the travel desk.' }] }
        }
        return super.onRecordSave(record)
    }
}

export const createExpensesProvider = () => new ExpensesProvider({
    dataSource: EXPENSES,
    metadata: { PrimaryIdAttribute: 'expenseid', PrimaryNameAttribute: 'description', LogicalName: 'expense' },
    columns: EXPENSE_COLUMNS,
})
