import React from 'react'
import { Grid, createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const loadOrders = async (): Promise<IDatasetControlStore> => {
    const provider = createOrdersProvider()
    provider.grouping.addGroupBy({ columnName: 'country', alias: 'country_group' })
    provider.aggregation.addAggregation({ columnName: 'amount', alias: 'amount_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadOrders}>
    <DatasetControl.Body>
        <Grid.ServerSide enableOptionSetColors modules={[createGroupingModule(), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
