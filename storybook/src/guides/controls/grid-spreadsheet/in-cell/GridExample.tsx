import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const IN_CELL_COLUMNS = ['stock', 'onsale']

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        for (const colDef of columnDefs) {
            if (IN_CELL_COLUMNS.includes(colDef.colId!)) {
                colDef.context = { ...colDef.context, oneClickEdit: true }
            }
        }
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
