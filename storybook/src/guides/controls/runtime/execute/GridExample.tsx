import React from 'react'
import { PrimaryButton } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControl, useDataProviderEvents, useDatasetControl } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createOrdersProvider, PACKED, WAITING } from './orders'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const packOrders = async (orders: IRecord[]) => {
    await wait(1800)
    const done = orders.find(order => Number(order.getValue('status')) !== WAITING)
    if (done) {
        throw new Error(`${done.getValue('number')} is not waiting to be packed.`)
    }
    orders.forEach(order => order.setValue('status', PACKED))
}

const PackButton = () => {
    const control = useDatasetControl()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const orders = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const count = orders.length === 1 ? '1 order' : `${orders.length} orders`

    const onClick = async () => {
        const isDone = await control.execute(async () => {
            await packOrders(orders)
            await provider.save(orders)
            return true
        }, {
            loading: { message: `Packing ${count}...` },
            error: { title: 'The orders could not be packed.', rethrow: false },
        })
        if (isDone) {
            provider.clearSelectedRecordIds()
            control.notifications.add({ id: 'courier', level: 'SUCCESS', text: `Packed ${count}. The 14:00 courier collects them.`, onDismiss: () => control.notifications.remove('courier') })
        }
    }

    return <PrimaryButton text={orders.length === 0 ? 'Pack orders' : `Pack ${count}`} iconProps={{ iconName: 'Package' }} disabled={orders.length === 0} onClick={onClick} />
}

const onSetup = (control: IDatasetControl) => control.parts.observe('notifications', notifications =>
    notifications.add({ id: 'courier', level: 'INFO', text: 'The courier collects packed orders at 14:00.' }))

const GridExample = () => <DatasetControl.Root onSetup={onSetup} onLoad={async () => ({ provider: createOrdersProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <PackButton />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
