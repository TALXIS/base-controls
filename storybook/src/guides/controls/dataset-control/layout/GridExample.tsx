import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, IDatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'

const SelectedCount = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    return <Text>{provider.getSelectedRecordIds().length} of {provider.getRecords().length} selected</Text>
}

//runs for the notifications part of every load
const onSetup = (control: IDatasetControl) => control.parts.observe('notifications', notifications => notifications.add({
    id: 'sync',
    level: 'INFO',
    text: 'Tickets come in from the help desk every 15 minutes.',
    onDismiss: () => notifications.remove('sync'),
}))

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createTicketsProvider(10) })} onSetup={onSetup} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <Text variant='large'>Support tickets</Text>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedCount />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
