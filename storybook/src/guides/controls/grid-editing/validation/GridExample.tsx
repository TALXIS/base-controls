import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const WON = 4
const LOST = 5

const onSetup = (grid: IGrid) => grid.services.get('validation').hooks.validation.add((result, { record, columnName }) => {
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

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
