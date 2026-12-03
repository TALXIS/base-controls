import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { isClosed, loadDeals } from './deals'

const onSetup = (grid: IGrid) => {
    //the editing module loads after onSetup, so wait for it
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            if (isClosed(record)) {
                result.isLocked = true
            }
        })
        //a closed deal can still be reopened
        editing.locks.hooks.cell.add((result, { record, columnName }) => {
            if (columnName === 'stage' && isClosed(record)) {
                result.isLocked = false
            }
        })
    })
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='340px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
