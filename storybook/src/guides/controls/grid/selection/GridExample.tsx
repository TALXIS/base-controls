import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const SelectedDeals = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const deals = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const total = deals.reduce((sum, deal) => sum + Number(deal.getValue('value')), 0)
    return <Text>{deals.length === 0 ? 'Tick deals to add them up' : `${deals.length} selected, worth ${total.toLocaleString()} in total`}</Text>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedDeals />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
