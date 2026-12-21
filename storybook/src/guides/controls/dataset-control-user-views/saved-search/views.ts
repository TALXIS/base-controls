import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'

const ENGINEERING = 2

export const VIEWS: IDatasetControlView[] = [
    { id: 'everyone', name: 'Everyone' },
    { id: 'engineering', name: 'Engineering' },
]

export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'engineering') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'department', conditionOperator: Operators.Equal.Value, value: String(ENGINEERING) }] })
        return { columns: [{ name: 'name' }, { name: 'role' }, { name: 'location' }, { name: 'email' }, { name: 'department', isHidden: true }] }
    }
    provider.setFiltering(null)
    return { columns: [{ name: 'name' }, { name: 'role' }, { name: 'department' }, { name: 'location' }, { name: 'holiday' }] }
}
