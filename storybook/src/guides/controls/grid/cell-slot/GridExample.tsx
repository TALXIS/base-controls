import React from 'react'
import { CellUiValueRendererComponents, ClientSideGrid, DatasetControl, ICellRendererComponents, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const probabilityCell: ICellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => defaultRender({
            ...props,
            components: {
                ...props.components,
                onRenderText: text => CellUiValueRendererComponents.onRenderText({ ...text, text: text.isPlaceholder ? text.text : `${text.text} %` }),
            },
        }),
    },
}

const onSetup = (grid: IGrid) => grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
    const probability = columnDefs.find(columnDef => columnDef.colId === 'probability')
    if (probability) {
        probability.cellRendererParams = { ...probability.cellRendererParams, components: probabilityCell }
    }
})

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl>
