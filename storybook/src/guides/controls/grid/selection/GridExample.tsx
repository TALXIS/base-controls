import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents, usePcfContext } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const VAN_LIMIT_KG = 50

const VanLoad = () => {
    const { formatting } = usePcfContext()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const shipments = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const weight = shipments.reduce((sum, shipment) => sum + Number(shipment.getValue('weight')), 0)
    const load = `${shipments.length} parcels, ${formatting.formatDecimal(weight, 1)} of the van's ${VAN_LIMIT_KG} kg`
    return <Text>{weight > VAN_LIMIT_KG ? `${load}: too heavy` : load}</Text>
}

const loadShipments = async (): Promise<IDatasetControlStore> => {
    const provider = createShipmentsProvider()
    provider.setSelectedRecordIds(['s1', 's4'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadShipments}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <VanLoad />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
