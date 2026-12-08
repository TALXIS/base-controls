import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { HIGH, RESOLVED } from './tickets'

export const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets' },
    { id: 'urgent', name: 'High priority' },
    { id: 'resolved', name: 'Resolved' },
]

//a column the view filters by must be in it, even hidden
export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'urgent') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }] })
        return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    }
    if (viewId === 'resolved') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(RESOLVED) }] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
    }
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }] })
    return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
}
