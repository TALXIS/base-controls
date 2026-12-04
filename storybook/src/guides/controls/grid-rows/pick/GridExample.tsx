import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, IDatasetControlStore, IGrid, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const CLOSED_STAGES = [4, 5]

const onSetup = (grid: IGrid) => {
    grid.modules.observe('rowSelection', rowSelection => rowSelection.hooks.selectRecords.add((selection, { provider }) => {
        const records = provider.getRecordsMap()
        selection.recordIds = selection.recordIds.filter(id => !CLOSED_STAGES.includes(Number(records[id]?.getValue('stage'))))
    }))
}

const PickedDeals = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const count = provider.getSelectedRecordIds().length
    return <Text>{count === 1 ? '1 open deal picked' : `${count} open deals picked`}</Text>
}

const loadDeals = async (): Promise<IDatasetControlStore> => {
    const provider = createDealsProvider()
    provider.setSelectedRecordIds(['d1', 'd7'])
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadDeals}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PickedDeals />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
