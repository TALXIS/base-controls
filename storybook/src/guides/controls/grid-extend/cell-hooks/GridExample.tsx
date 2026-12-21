import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const IN_TRANSIT = 1
const DELIVERED = 2
const HEAVY_KG = 20

const onSetup = (grid: IGrid) => {
    const cells = grid.cells
    const fields = grid.fields
    cells.hooks.theme.add((builder, { columnName, row, value }) => {
        if (row === 'record' && columnName === 'weight' && Number(value) > HEAVY_KG) {
            builder.tint('#ca5010')
        }
    })
    cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'status' && Number(record.getValue('status')) === IN_TRANSIT) {
            result.commands.push({
                key: 'delivered',
                text: 'Mark as delivered',
                iconName: 'CheckMark',
                iconOnly: true,
                title: 'Mark as delivered',
                onExecute: () => fields.get(record, 'status').setValue(DELIVERED),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createShipmentsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
