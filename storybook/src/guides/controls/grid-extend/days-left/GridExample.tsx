import React from 'react'
import dayjs from 'dayjs'
import { ClientSideGrid, createEditingModule, DatasetControl, Grid, IGrid, IGridCellParams, useGridCell } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const PAID = 3

const describe = (days: number) => {
    if (days === 0) {
        return 'Due today'
    }
    const count = Math.abs(days) === 1 ? '1 day' : `${Math.abs(days)} days`
    return days < 0 ? `${count} overdue` : `In ${count}`
}

const DueIn = () => {
    const invoice = useGridCell().getRecord()
    const due = invoice.getValue('due')
    if (!due || Number(invoice.getValue('status')) === PAID) {
        return <Grid.Cell.Ui.ValueRenderer value={{ type: 'placeholder', text: '---' }} alignment='right' />
    }
    const days = dayjs(due).startOf('day').diff(dayjs().startOf('day'), 'day')
    const suffixIcon = days < 0 ? { iconName: 'Warning', title: 'Overdue' } : undefined
    return <Grid.Cell.Ui.ValueRenderer value={{ type: 'text', text: describe(days) }} alignment='right' suffixIcon={suffixIcon} />
}

const DueInCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Theme>
        <Grid.Cell.Container>
            <Grid.Cell.Loading>
                <Grid.Cell.Control>
                    <DueIn />
                </Grid.Cell.Control>
            </Grid.Cell.Loading>
        </Grid.Cell.Container>
    </Grid.Cell.Theme>
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    const columns = grid.services.get('columns')
    columns.hooks.columnDefinitions.add(columnDefs => {
        const dueIn = columns.createUnboundColDef({ colId: 'duein', headerName: 'Due in', initialWidth: 140, cellRenderer: DueInCell, context: { alignment: 'right' } })
        columnDefs.splice(columnDefs.findIndex(columnDef => columnDef.colId === 'due') + 1, 0, dueIn)
    })
    //not a provider column, so it is redrawn when what it reads changes
    grid.services.observe('provider', provider => provider.addEventListener('onRecordColumnValueChanged', (_invoice, columnName) => {
        if (columnName === 'due' || columnName === 'status') {
            grid.services.get('cells').render({ columnNames: ['duein'] })
        }
    }))
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createInvoicesProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
