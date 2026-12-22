import React from 'react'
import { ProgressIndicator } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents, usePcfContext, useTheme } from '@talxis/frontend'
import { createParcelsProvider } from './parcels'

const VAN_LIMIT_KG = 50

const VanLoad = () => {
    const theme = useTheme()
    const { formatting } = usePcfContext()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const parcels = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const weight = parcels.reduce((sum, parcel) => sum + Number(parcel.getValue('weight')), 0)
    const isTooHeavy = weight > VAN_LIMIT_KG
    const load = `${parcels.length} parcels, ${formatting.formatDecimal(weight, 1)} of the van's ${VAN_LIMIT_KG} kg`
    return <ProgressIndicator
        styles={{ root: { width: 320 }, progressBar: isTooHeavy ? { backgroundColor: theme.semanticColors.errorIcon } : undefined }}
        label={isTooHeavy ? `${load}: too heavy` : load}
        percentComplete={weight / VAN_LIMIT_KG}
    />
}

const loadParcels = async (): Promise<IDatasetControlStore> => {
    const provider = createParcelsProvider()
    provider.setSelectedRecordIds(['p1', 'p4'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadParcels}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <VanLoad />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
