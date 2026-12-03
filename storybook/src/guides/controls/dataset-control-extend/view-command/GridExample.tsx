import React from 'react'
import { ClientSideGrid, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/client-libraries'
import { createTicketsProvider, HIGH, RESOLVED } from './tickets'

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => [{ id: 'open', name: 'Open tickets', default: true }, { id: 'urgent', name: 'High priority' }],
    getView: async (viewId, provider) => {
        const condition = viewId === 'open'
            ? { attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }
            : { attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [condition] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
    },
})

const summarise = (control: IDatasetControl) => {
    const counts = new Map<string, number>()
    control.provider.getRecords().forEach(ticket => {
        const status = ticket.getFormattedValue('status') ?? 'No status'
        counts.set(status, (counts.get(status) ?? 0) + 1)
    })
    const text = [...counts].map(([status, count]) => `${count} ${status.toLowerCase()}`).join(', ')
    control.notifications.add({ id: 'summary', level: 'INFO', text: `${control.getView()?.name}: ${text}.`, onDismiss: () => control.notifications.remove('summary') })
}

//the view switcher is a new part on every load
const onSetup = (control: IDatasetControl) => control.parts.observe('viewSwitcher', viewSwitcher => viewSwitcher.hooks.commands.add(commands => {
    commands.push({ key: 'summary', text: 'Summarise this view', iconName: 'BarChartVertical', onExecute: () => summarise(control) })
}))

const GridExample = () => <DatasetControl onLoad={loadTickets} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>
