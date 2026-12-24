import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/frontend'
import { createDealsProvider, LOST, WON } from './deals'

const onSetup = (grid: IGrid) => grid.validation.hooks.result.add((result, { record, columnName }) => {
    if (columnName !== 'probability') {
        return
    }
    const stage = Number(record.getValue('stage'))
    const probability = Number(record.getValue('probability'))
    if (stage === WON && probability !== 100) {
        result.error = true
        result.errorMessage = 'A won deal has a probability of 100%.'
    }
    if (stage === LOST && probability !== 0) {
        result.error = true
        result.errorMessage = 'A lost deal has a probability of 0%.'
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon enableRefresh={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
