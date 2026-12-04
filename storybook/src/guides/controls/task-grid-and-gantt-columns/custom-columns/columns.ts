import type { ICustomColumnRow, ICustomColumnValuesRow } from '@talxis/base-controls'
import { DatasetConstants } from '@talxis/client-libraries'

//a custom column's full name ends with the suffix
export const BUDGET = 'budget' + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX
export const RISK = 'risk' + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX

export const CUSTOM_COLUMNS: ICustomColumnRow[] = [
    { name: 'budget', displayName: 'Budget', dataType: 'Currency', precision: 0 },
    { name: 'risk', displayName: 'Risk', dataType: 'OptionSet', options: ['Low', 'Medium', 'High'] },
    { name: 'supplier', displayName: 'Supplier', dataType: 'SingleLine.Text' },
]

//a choice holds the option's number, from 1
export const CUSTOM_VALUES: ICustomColumnValuesRow[] = [
    { taskId: 'design', values: { [BUDGET]: 12000, [RISK]: 2 } },
    { taskId: 'home', values: { [BUDGET]: 5000, [RISK]: 1 } },
    { taskId: 'products', values: { [BUDGET]: 7000, [RISK]: 3 } },
    { taskId: 'build', values: { [BUDGET]: 20000, [RISK]: 2 } },
    { taskId: 'pages', values: { [BUDGET]: 15000, [RISK]: 2 } },
    { taskId: 'content', values: { [BUDGET]: 3000, [RISK]: 1 } },
]
