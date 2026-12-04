import React from 'react'
import { PrimaryButton } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, useDataProviderEvents, useDatasetControl } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { createShipmentsProvider, DELIVERED } from './shipments'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const markDelivered = async (shipments: IRecord[]) => {
    await wait(1500)
    const delivered = shipments.find(shipment => Number(shipment.getValue('status')) === DELIVERED)
    if (delivered) {
        throw new Error(`${delivered.getValue('reference')} has already been delivered.`)
    }
    shipments.forEach(shipment => shipment.setValue('status', DELIVERED))
}

const MarkDeliveredButton = () => {
    const control = useDatasetControl()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const shipments = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const count = shipments.length === 1 ? '1 shipment' : `${shipments.length} shipments`

    const onClick = async () => {
        const isDone = await control.execute(async () => {
            await markDelivered(shipments)
            await provider.save(shipments)
            return true
        }, {
            loading: { message: `Marking ${count} as delivered...` },
            error: { title: 'The shipments could not be marked as delivered.', rethrow: false },
        })
        if (isDone) {
            provider.clearSelectedRecordIds()
            control.notifications.add({ id: 'delivered', level: 'SUCCESS', text: `Marked ${count} as delivered.`, onDismiss: () => control.notifications.remove('delivered') })
        }
    }

    return <PrimaryButton text={shipments.length === 0 ? 'Mark as delivered' : `Mark ${count} as delivered`} iconProps={{ iconName: 'CheckMark' }} disabled={shipments.length === 0} onClick={onClick} />
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createShipmentsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <MarkDeliveredButton />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl>
