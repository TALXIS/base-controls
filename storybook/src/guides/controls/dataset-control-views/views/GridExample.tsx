import React from 'react'
import { Grid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createTicketsProvider, HIGH, RESOLVED } from './tickets'

const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets', default: true },
    { id: 'urgent', name: 'High priority' },
    { id: 'resolved', name: 'Resolved' },
]

//a column the view filters by must be in it, even hidden
const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'open') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
    }
    if (viewId === 'urgent') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [
            { attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) },
            { attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) },
        ] })
        return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    }
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(RESOLVED) }] })
    return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
}

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
