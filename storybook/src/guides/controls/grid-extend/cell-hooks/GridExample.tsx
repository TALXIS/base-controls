import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const IN_TRANSIT = 1
const DELIVERED = 2
const HEAVY_KG = 20

const onSetup = (grid: IGrid) => {
    const cells = grid.services.get('cells')
    const fields = grid.services.get('fields')
    cells.hooks.theme.add((builder, { record, columnName }) => {
        if (columnName === 'weight' && Number(record.getValue('weight')) > HEAVY_KG) {
            builder.tint('#ca5010')
        }
    })
    cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'status' && Number(record.getValue('status')) === IN_TRANSIT) {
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

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createShipmentsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl>
