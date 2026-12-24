import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createEditingModule, DatasetControl, IGrid, useDataProvider } from '@talxis/frontend'
import { createStoresProvider } from './stores'

const ALWAYS_OPEN_COLUMNS = ['sunday', 'delivery', 'seats']

const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(columnDefs => {
    for (const columnDef of columnDefs) {
        if (ALWAYS_OPEN_COLUMNS.includes(columnDef.colId!)) {
            columnDef.context = { ...columnDef.context, oneClickEdit: true }
        }
    }
})

const LastSave = () => {
    const provider = useDataProvider()
    const [status, setStatus] = React.useState('Nothing to save yet')

    React.useEffect(() => provider.addEventListener('onAfterRecordSaved', result => {
        const store = provider.getRecordsMap()[result.recordId].getValue('name')
        setStatus(result.success ? `${store} is saved` : `${store} could not be saved`)
    }), [provider])

    return <Text>{status}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createStoresProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <LastSave />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
