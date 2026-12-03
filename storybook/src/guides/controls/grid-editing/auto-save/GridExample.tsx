import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createEditingModule, DatasetControl, useDataProvider } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const SaveStatus = () => {
    const provider = useDataProvider()
    const [status, setStatus] = React.useState('No changes yet')

    React.useEffect(() => {
        const removers = [
            provider.addEventListener('onBeforeRecordSaved', deal => setStatus(`Saving ${deal.getValue('name')}…`)),
            provider.addEventListener('onAfterRecordSaved', result => setStatus(result.success ? `Saved ${provider.getRecordsMap()[result.recordId].getValue('name')}` : 'The last change could not be saved')),
        ]
        return () => removers.forEach(remove => remove())
    }, [provider])

    return <Text>{status}</Text>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SaveStatus />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
