import React from 'react'
import { ClientSideGrid, DatasetControl, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        columnDefs.find(colDef => colDef.colId === 'name')!.pinned = 'left'
        columnDefs.find(colDef => colDef.colId === 'value')!.pinned = 'right'
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl>
