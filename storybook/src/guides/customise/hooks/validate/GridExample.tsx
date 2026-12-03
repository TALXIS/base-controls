import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { loadDeals } from './deals'

const MAX_DISCOUNT = 20

const onSetup = (grid: IGrid) => {
    grid.services.get('validation').hooks.validation.add((result, { record, columnName }) => {
        if (columnName === 'discount' && Number(record.getValue('discount')) > MAX_DISCOUNT) {
            result.error = true
            result.errorMessage = `A discount over ${MAX_DISCOUNT}% needs the sales director to approve it.`
        }
    })
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='344px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
