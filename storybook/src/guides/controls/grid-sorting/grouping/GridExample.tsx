import React from 'react'
import { Grid, createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

//grouping and totals are set on the provider before it loads
const loadEmployees = async (): Promise<IDatasetControlStore> => {
    const provider = createEmployeesProvider()
    provider.grouping.addGroupBy({ columnName: 'department', alias: 'department_group' })
    provider.aggregation.addAggregation({ columnName: 'holiday', alias: 'holiday_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createGroupingModule({ defaultExpandedLevel: 0 }), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
