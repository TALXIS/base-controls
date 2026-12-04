import React from 'react'
import { ClientSideGrid, DatasetControl, IGrid } from '@talxis/base-controls'
import { createSalesProvider } from './sales'

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        columnDefs.find(colDef => colDef.colId === 'store')!.pinned = 'left'
        columnDefs.find(colDef => colDef.colId === 'total')!.pinned = 'right'
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createSalesProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl>
