import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, ICellRendererComponents, IGrid } from '@talxis/base-controls'
import { ProgressIndicator, Stack } from '@fluentui/react'
import { loadProjects } from './projects'

const PROGRESS_CELL: ICellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }} styles={{ root: { width: '100%' } }}>
            <ProgressIndicator percentComplete={Number(props.parameters.value.raw ?? 0) / 100} styles={{ root: { flex: 1 } }} />
            {defaultRender(props)}
        </Stack>,
    },
}

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        const progress = columnDefs.find(colDef => colDef.colId === 'progress')!
        progress.cellRendererParams = { ...progress.cellRendererParams, components: PROGRESS_CELL }
    })
}

const GridExample = () => <DatasetControl onLoad={loadProjects} height='270px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
