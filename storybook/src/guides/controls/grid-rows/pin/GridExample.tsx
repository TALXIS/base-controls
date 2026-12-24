import React from 'react'
import { Grid, DatasetControl, IGrid } from '@talxis/frontend'
import { createSalesProvider } from './sales'

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            if (columnDef.colId === 'store') {
                columnDef.pinned = 'left'
            }
            if (columnDef.colId === 'target') {
                columnDef.pinned = 'right'
            }
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createSalesProvider() })} height='380px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl.Root>
