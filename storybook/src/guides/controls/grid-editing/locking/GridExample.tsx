import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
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

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
