import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/frontend'
import { createShipmentsProvider, DELAYED, DELIVERED, IN_TRANSIT } from './shipments'

const HEAVY_KG = 20

const onSetup = (grid: IGrid) => {
    const { palette } = grid.fluentTheme
    grid.cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
        if (row !== 'record') {
            return
        }
        if (Number(record.getValue('status')) === DELAYED) {
            builder.tint(palette.red)
        }
        if (columnName === 'weight' && Number(value) > HEAVY_KG) {
            builder.tint(palette.orange, 'strong')
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'status' && Number(record.getValue('status')) === IN_TRANSIT) {
            result.commands.push({ key: 'delivered', text: 'Delivered', iconName: 'CheckMark', onExecute: () => grid.fields.get(record, 'status').setValue(DELIVERED) })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createShipmentsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
