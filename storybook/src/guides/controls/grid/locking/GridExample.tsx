import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const WON = 4
const LOST = 5

//the editing module loads after onSetup
const onSetup = (grid: IGrid) => grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
    const stage = Number(record.getValue('stage'))
    if (stage === WON || stage === LOST) {
        result.isLocked = true
    }
}))

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
