import React from 'react'
import dayjs from 'dayjs'
import { createAggregationModule, createEditingModule, createFilteringModule, createSortingModule, DatasetControl, Field, Grid, IDatasetControlStore, IGrid, useGridField } from '@talxis/frontend'
import { createOrdersProvider, SHIPPED } from './orders'

const loadOrders = async (): Promise<IDatasetControlStore> => {
    const provider = createOrdersProvider()
    provider.aggregation.addAggregation({ columnName: 'amount', alias: 'amount_sum', aggregationFunction: 'sum' })
    return { provider }
}

const Packed = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    return <div style={{ alignSelf: 'center', padding: '0 9px' }}>
        <Field.Progress percent={percent} text={`${percent}%`} />
    </div>
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const packed = columnDefs.find(columnDef => columnDef.colId === 'packed')!
        packed.cellRendererParams = { ...packed.cellRendererParams, components: { columnControl: { onRender: () => <Packed /> } } }
        packed.context = { ...packed.context, alignment: 'left' }
    })
    //an order that should have left by now turns red
    grid.cells.hooks.theme.add((builder, { record, columnName, row, value }) => {
        if (row === 'record' && columnName === 'promised' && Number(record.getValue('status')) !== SHIPPED && dayjs(value as string).isBefore(dayjs(), 'day')) {
            builder.tint(grid.fluentTheme.palette.red)
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadOrders} height='480px'>
    <DatasetControl.Body>
        <Grid.ClientSide
            enableOptionSetColors
            onSetup={onSetup}
            modules={[createSortingModule(), createFilteringModule(), createAggregationModule(), createEditingModule({ enableAutoSave: true })]}
        />
    </DatasetControl.Body>
</DatasetControl.Root>
