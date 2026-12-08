import React from 'react'
import {
    ClientSideGrid, DatasetControl, DatasetControlUiEmptyStateComponents, DatasetControlUiQuickFindComponents,
    DatasetControlUiViewSwitcherComponents, IDatasetControlViewsStore,
} from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createTicketsProvider, HIGH, RESOLVED } from './tickets'

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => [{ id: 'open', name: 'Open tickets', default: true }, { id: 'urgent', name: 'High priority' }],
    getView: async (viewId, provider) => {
        const condition = viewId === 'open'
            ? { attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }
            : { attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [condition] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    },
})

const GridExample = () => <DatasetControl onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher components={{
                onRender: props => DatasetControlUiViewSwitcherComponents.onRender({ ...props, iconName: 'Headset' }),
            }} />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind components={{
                onRenderTextField: props => DatasetControlUiQuickFindComponents.onRenderTextField({ ...props, placeholder: 'Ticket or customer' }),
            }} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors components={{
            overlays: {
                emptyState: {
                    onRenderText: props => DatasetControlUiEmptyStateComponents.onRenderText({ ...props, text: 'No tickets match. Try a customer, such as Contoso.' }),
                },
            },
        }} />
    </DatasetControl.Body>
</DatasetControl>
