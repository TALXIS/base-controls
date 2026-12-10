import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { isDelivered, loadShipments } from './shipments'

const onSetup = (grid: IGrid) => {
    //the editing module loads after onSetup
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            if (isDelivered(record)) {
                result.isLocked = true
            }
        })
        editing.locks.hooks.cell.add((result, { record, columnName }) => {
            if (columnName === 'notes' && isDelivered(record)) {
                result.isLocked = false
            }
        })
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadShipments} height='260px'>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
