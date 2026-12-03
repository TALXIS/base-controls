import React from 'react'
import { ClientSideGrid, createFilteringModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl>
