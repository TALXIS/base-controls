import React from 'react'
import { ClientSideGrid, createEditingModule, createRowSelectionModule, DatasetControl, Grid, IGrid, IGridCellParams, useGridCell, usePcfContext } from '@talxis/base-controls'
import { loadDeals } from './deals'

const WeightedValue = () => {
    const record = useGridCell().getRecord()
    const { formatting } = usePcfContext()
    const weighted = Number(record.getValue('value')) * Number(record.getValue('probability')) / 100
    return <Grid.Cell.Ui.ValueRenderer value={{ type: 'text', text: formatting.formatCurrency(weighted, 2) }} alignment='right' />
}

const WeightedCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Theme>
        <Grid.Cell.Container>
            <Grid.Cell.Loading>
                <Grid.Cell.Control>
                    <WeightedValue />
                </Grid.Cell.Control>
            </Grid.Cell.Loading>
        </Grid.Cell.Container>
    </Grid.Cell.Theme>
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    const columns = grid.services.get('columns')
    columns.hooks.columnDefinitions.add(columnDefs => {
        columnDefs.push(columns.createUnboundColDef({ colId: 'weighted', headerName: 'Weighted value', initialWidth: 150, cellRenderer: WeightedCell, context: { alignment: 'right' } }))
    })
    grid.services.observe('gridApi', () => grid.services.get('provider').addEventListener('onRecordColumnValueChanged', (_record, columnName) => {
        if (columnName === 'value' || columnName === 'probability') {
            grid.services.get('cells').render({ columnNames: ['weighted'] })
        }
    }))
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='340px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableZebra enableOptionSetColors modules={[createEditingModule(), createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl>
