import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/frontend'
import { createDealsProvider, LOST, WON } from './deals'

//the editing module loads after onSetup
const onSetup = (grid: IGrid) => grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
    const stage = Number(record.getValue('stage'))
    if (stage === WON || stage === LOST) {
        result.isLocked = true
    }
}))

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
