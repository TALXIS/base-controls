import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createEditingModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const UnsavedChanges = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged', 'onAfterSaved', 'onNewDataLoaded'])
    const count = provider.getDirtyRecordIds().length
    if (count === 0) {
        return <Text>Everything is saved</Text>
    }
    return <Text>{count === 1 ? '1 deal has unsaved changes' : `${count} deals have unsaved changes`}</Text>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <UnsavedChanges />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
