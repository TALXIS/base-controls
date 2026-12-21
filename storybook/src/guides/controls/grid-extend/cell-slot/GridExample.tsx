import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGridCellRendererComponents, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const probabilityCell: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => defaultRender({
            ...props,
            components: {
                ...props.components,
                onRenderText: text => <Grid.Ui.ValueRenderer.Text {...text} text={text.isPlaceholder ? text.text : `${text.text} %`} />,
            },
        }),
    },
}

const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(columnDefs => {
    const probability = columnDefs.find(columnDef => columnDef.colId === 'probability')
    if (probability) {
        probability.cellRendererParams = { ...probability.cellRendererParams, components: probabilityCell }
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
