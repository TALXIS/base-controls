import React from 'react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl } from '@talxis/frontend'
import { createDealsProvider } from './deals'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })} height='390px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
