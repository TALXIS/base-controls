import React from 'react'
import { Grid, createAggregationModule, createGroupingModule, DatasetControl } from '@talxis/frontend'
import { createDealsProvider } from './deals'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })} height='480px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createGroupingModule(), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
