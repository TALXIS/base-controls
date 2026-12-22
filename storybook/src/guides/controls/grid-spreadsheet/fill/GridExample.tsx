import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createEditingModule, DatasetControl, useDataProviderEvents } from '@talxis/frontend'
import { createDeliveriesProvider } from './deliveries'

const PlannedDeliveries = () => {
    const weeks = useDataProviderEvents(['onRecordColumnValueChanged', 'onNewDataLoaded']).getRecords()
    const planned = weeks.filter(week => week.getValue('delivery') && week.getValue('order')).length
    const bags = weeks.reduce((sum, week) => sum + Number(week.getValue('bags') ?? 0), 0)
    return <Text>{planned} of {weeks.length} deliveries are ready to order, {bags} bags planned</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDeliveriesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon enableRefresh={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            //the fill handle shows only in a grid that can be edited
            modules={[createEditingModule(), createCellRangeSelectionModule({ handle: { mode: 'fill' } })]}
        />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PlannedDeliveries />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
