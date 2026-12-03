import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { createUnsavedDealsModule } from './unsavedDeals'

const GridExample = () => <DatasetControl onLoad={loadDeals} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule(), createUnsavedDealsModule()]} />
    </DatasetControl.Body>
</DatasetControl>
