import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { loadInvoices } from './invoices'

const MAX_DISCOUNT = 15

const onSetup = (grid: IGrid) => {
    grid.services.get('validation').hooks.validation.add((result, { record, columnName }) => {
        if (columnName === 'discount' && Number(record.getValue('discount')) > MAX_DISCOUNT) {
            result.error = true
            result.errorMessage = `A discount over ${record.getDataProvider().getFormatting().formatPercent(MAX_DISCOUNT / 100, 0)} needs the finance director to approve it.`
        }
    })
}

const GridExample = () => <DatasetControl onLoad={loadInvoices} height='300px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
