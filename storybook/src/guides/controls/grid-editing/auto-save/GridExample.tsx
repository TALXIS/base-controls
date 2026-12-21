import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createEditingModule, DatasetControl, useDataProvider } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const SaveStatus = () => {
    const provider = useDataProvider()
    const [status, setStatus] = React.useState('Every change is saved as soon as it is made')

    React.useEffect(() => {
        const removers = [
            provider.addEventListener('onBeforeRecordSaved', employee => setStatus(`Saving ${employee.getValue('name')}…`)),
            provider.addEventListener('onAfterRecordSaved', result => setStatus(result.success ? `Saved ${provider.getRecordsMap()[result.recordId].getValue('name')}` : 'The last change could not be saved')),
        ]
        return () => removers.forEach(remove => remove())
    }, [provider])

    return <Text>{status}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SaveStatus />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
