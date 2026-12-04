import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const DealDetails = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    const deal = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!deal) {
        return <Text>Pick a deal to see its next step.</Text>
    }
    return <Stack tokens={{ childrenGap: 4 }}>
        <Text variant='mediumPlus'>{deal.getFormattedValue('name')}, {deal.getFormattedValue('value')}</Text>
        <Text>{deal.getFormattedValue('nextstep') || 'No next step yet.'}</Text>
    </Stack>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'single' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DealDetails />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
