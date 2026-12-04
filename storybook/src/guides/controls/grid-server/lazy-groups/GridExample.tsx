import React from 'react'
import { createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore, ServerSideGrid } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const loadOrders = async (): Promise<IDatasetControlStore> => {
    const provider = createOrdersProvider()
    provider.grouping.addGroupBy({ columnName: 'country', alias: 'country_group' })
    provider.aggregation.addAggregation({ columnName: 'amount', alias: 'amount_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadOrders}>
    <DatasetControl.Body>
        <ServerSideGrid enableOptionSetColors modules={[createGroupingModule(), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl>
