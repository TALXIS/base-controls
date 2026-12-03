import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, ICellRendererComponents, IGrid } from '@talxis/base-controls'
import { ProgressIndicator, Stack } from '@fluentui/react'
import { loadDeals } from './deals'

const PROBABILITY_CELL: ICellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }} styles={{ root: { width: '100%' } }}>
            <ProgressIndicator percentComplete={Number(props.parameters.value.raw ?? 0) / 100} styles={{ root: { flex: 1 } }} />
            {defaultRender(props)}
        </Stack>,
    },
}

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        const probability = columnDefs.find(colDef => colDef.colId === 'probability')!
        probability.cellRendererParams = { ...probability.cellRendererParams, components: PROBABILITY_CELL }
    })
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='300px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
