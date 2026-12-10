import React from 'react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
