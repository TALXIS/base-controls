import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'

export const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All shops' },
    { id: 'sunday', name: 'Open on Sunday' },
    { id: 'delivery', name: 'With delivery' },
]

const onlyWhere = (provider: IDataProvider, columnName: string) => provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: columnName, conditionOperator: Operators.Equal.Value, value: '1' }] })

export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'sunday') {
        onlyWhere(provider, 'sunday')
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'sunday' }] }
    }
    if (viewId === 'delivery') {
        onlyWhere(provider, 'delivery')
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'seats' }, { name: 'delivery' }] }
    }
    provider.setFiltering(null)
    return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'seats' }, { name: 'sunday' }, { name: 'delivery' }] }
}
