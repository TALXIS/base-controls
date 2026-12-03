import React from 'react'
import { ClientSideGrid, createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

//grouping and totals are set on the provider before it loads
const loadDeals = async (): Promise<IDatasetControlStore> => {
    const provider = createDealsProvider()
    provider.grouping.addGroupBy({ columnName: 'stage', alias: 'stage_group' })
    provider.aggregation.addAggregation({ columnName: 'value', alias: 'value_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='460px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createGroupingModule({ defaultExpandedLevel: 0 }), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl>
