import React from 'react'
import dayjs from 'dayjs'
import { ClientSideGrid, createEditingModule, DatasetControl, Grid, IGrid, IGridCellParams, useGridCell } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { createDealsProvider } from './deals'

const WON = 4
const LOST = 5

const isOpen = (deal: IRecord) => ![WON, LOST].includes(Number(deal.getValue('stage')))

const describe = (days: number) => {
    if (days === 0) {
        return 'Closes today'
    }
    const count = Math.abs(days) === 1 ? '1 day' : `${Math.abs(days)} days`
    return days < 0 ? `${count} late` : `${count} left`
}

const DaysLeft = () => {
    const deal = useGridCell().getRecord()
    const closeDate = deal.getValue('closedate')
    if (!closeDate || !isOpen(deal)) {
        return <Grid.Cell.Ui.ValueRenderer value={{ type: 'placeholder', text: '---' }} alignment='right' />
    }
    const days = dayjs(closeDate).startOf('day').diff(dayjs().startOf('day'), 'day')
    const suffixIcon = days < 0 ? { iconName: 'Warning', title: 'Past its close date' } : undefined
    return <Grid.Cell.Ui.ValueRenderer value={{ type: 'text', text: describe(days) }} alignment='right' suffixIcon={suffixIcon} />
}

const DaysLeftCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Theme>
        <Grid.Cell.Container>
            <Grid.Cell.Loading>
                <Grid.Cell.Control>
                    <DaysLeft />
                </Grid.Cell.Control>
            </Grid.Cell.Loading>
        </Grid.Cell.Container>
    </Grid.Cell.Theme>
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    const columns = grid.services.get('columns')
    columns.hooks.columnDefinitions.add(columnDefs => {
        const daysLeft = columns.createUnboundColDef({ colId: 'daysleft', headerName: 'Days left', initialWidth: 140, cellRenderer: DaysLeftCell, context: { alignment: 'right' } })
        columnDefs.splice(columnDefs.findIndex(columnDef => columnDef.colId === 'closedate') + 1, 0, daysLeft)
    })
    //not a provider column, so it is redrawn when what it reads changes
    grid.services.observe('provider', provider => provider.addEventListener('onRecordColumnValueChanged', (_deal, columnName) => {
        if (columnName === 'closedate' || columnName === 'stage') {
            grid.services.get('cells').render({ columnNames: ['daysleft'] })
        }
    }))
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
