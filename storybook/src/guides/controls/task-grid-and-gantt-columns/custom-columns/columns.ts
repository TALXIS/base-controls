import type { ICustomColumnRow, ICustomColumnValuesRow } from '@talxis/base-controls'
import { DatasetConstants } from '@talxis/base-controls/data'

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
    { taskId: 'stand', values: { [BUDGET]: 24000, [RISK]: 2 } },
    { taskId: 'design', values: { [BUDGET]: 4000, [RISK]: 1 } },
    { taskId: 'carpentry', values: { [BUDGET]: 14000, [RISK]: 3 } },
    { taskId: 'screens', values: { [BUDGET]: 6000, [RISK]: 2 } },
    { taskId: 'show', values: { [BUDGET]: 9000, [RISK]: 1 } },
    { taskId: 'brochures', values: { [BUDGET]: 2500, [RISK]: 1 } },
    { taskId: 'staff', values: { [BUDGET]: 6500, [RISK]: 2 } },
]
