import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, ICellRendererComponents, IGrid, useTheme } from '@talxis/base-controls'
import { Stack } from '@fluentui/react'
import { loadProjects } from './projects'

const ProgressBar = (props: { percent: number }) => {
    const { palette } = useTheme()
    return <div style={{ flex: 1, height: 8, borderRadius: 4, background: palette.neutralLighter }}>
        <div style={{ width: `${props.percent}%`, height: '100%', borderRadius: 4, background: props.percent === 100 ? palette.green : palette.themePrimary }} />
    </div>
}

const PROGRESS_CELL: ICellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }} styles={{ root: { width: '100%' } }}>
            <ProgressBar percent={Number(props.parameters.value.raw ?? 0)} />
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
