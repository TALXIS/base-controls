import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents, usePcfContext } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const SelectedWeight = () => {
    const { formatting } = usePcfContext()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const shipments = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const weight = shipments.reduce((sum, shipment) => sum + Number(shipment.getValue('weight')), 0)
    return <Text>{shipments.length === 0 ? 'Tick shipments to weigh them' : `${shipments.length} selected, ${formatting.formatDecimal(weight, 1)} kg in total`}</Text>
}

const loadShipments = async (): Promise<IDatasetControlStore> => {
    const provider = createShipmentsProvider()
    provider.setSelectedRecordIds(['s1', 's4'])
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadShipments}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedWeight />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
