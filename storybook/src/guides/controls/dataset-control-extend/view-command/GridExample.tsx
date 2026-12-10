import React from 'react'
import { Grid, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createStoresProvider } from './stores'

const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createStoresProvider(),
    getViews: async () => [{ id: 'all', name: 'All shops', default: true }, { id: 'sunday', name: 'Open on Sunday' }],
    getView: async (viewId, provider) => {
        provider.setFiltering(viewId === 'sunday' ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'sunday', conditionOperator: Operators.Equal.Value, value: '1' }] } : null)
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'seats' }, { name: 'sunday' }] }
    },
})

const summarise = (control: IDatasetControl) => {
    const stores = control.provider.getRecords()
    const seats = stores.reduce((sum, store) => sum + Number(store.getValue('seats')), 0)
    control.notifications.add({ id: 'summary', level: 'INFO', text: `${control.getView()?.name}: ${stores.length} shops, ${seats} seats.`, onDismiss: () => control.notifications.remove('summary') })
}

//the view switcher is a new part on every load
const onSetup = (control: IDatasetControl) => control.parts.observe('viewSwitcher', viewSwitcher => viewSwitcher.hooks.commands.add(commands => {
    commands.push({ key: 'summary', text: 'Summarise this view', iconName: 'BarChartVertical', onExecute: () => summarise(control) })
}))

const GridExample = () => <DatasetControl.Root onLoad={loadStores} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
