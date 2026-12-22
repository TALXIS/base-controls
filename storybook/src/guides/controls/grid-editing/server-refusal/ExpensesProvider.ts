import { IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/frontend/data'
import { EXPENSE_COLUMNS, EXPENSES, MEALS } from './expenses'

const MEAL_LIMIT = 150

//stands in for your API, which checks each claim against the expense policy
class ExpensesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 600))
        if (Number(record.getValue('category')) === MEALS && Number(record.getValue('amount')) > MEAL_LIMIT) {
            return {
                recordId: record.getRecordId(),
                success: false,
                fields: [],
                errors: [{ fieldName: 'amount', message: `Meals are paid up to $${MEAL_LIMIT}. Ask your manager to approve the rest.` }],
            }
        }
        return super.onRecordSave(record)
    }
}

export const createExpensesProvider = () => new ExpensesProvider({
    dataSource: EXPENSES,
    metadata: { PrimaryIdAttribute: 'expenseid', PrimaryNameAttribute: 'description', LogicalName: 'expense' },
    columns: EXPENSE_COLUMNS,
})
