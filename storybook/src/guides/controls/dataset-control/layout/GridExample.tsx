import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createStoresProvider } from './stores'

const SelectedCount = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    return <Text>{provider.getSelectedRecordIds().length} of {provider.getRecords().length} selected</Text>
}

//runs for the notifications part of every load
const onSetup = (control: IDatasetControl) => control.parts.observe('notifications', notifications => notifications.add({
    id: 'sync',
    level: 'INFO',
    text: 'Opening hours come from the tills every night.',
    onDismiss: () => notifications.remove('sync'),
}))

const loadStores = async (): Promise<IDatasetControlStore> => {
    const provider = createStoresProvider()
    provider.setSelectedRecordIds(['st1', 'st3'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadStores} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <Text variant='large'>Coffee shops</Text>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedCount />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
