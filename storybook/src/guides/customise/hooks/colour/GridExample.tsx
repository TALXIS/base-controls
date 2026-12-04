import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { getStock, isLow, loadProducts } from './products'

const onSetup = (grid: IGrid) => {
    grid.services.get('cells').hooks.theme.add((builder, { record, columnName, row }) => {
        if (row !== 'record') {
            return
        }
        if (getStock(record) === 0) {
            builder.tint('#d13438', columnName === 'stock' ? 'solid' : 'subtle')
        }
        else if (columnName === 'stock' && isLow(record)) {
            builder.tint('#ca5010', 'strong')
        }
    })
}

const GridExample = () => <DatasetControl onLoad={loadProducts} height='300px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
