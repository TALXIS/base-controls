import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createEditingModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const UnsavedChanges = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged', 'onAfterSaved', 'onNewDataLoaded'])
    const count = provider.getDirtyRecordIds().length
    return <Text>{count === 0 ? 'Everything is saved' : `${count} deals have unsaved changes`}</Text>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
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
