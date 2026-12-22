import React from 'react'
import { createEditingModule, DatasetControl, Grid, IGrid, useGridCell, useGridField, usePcfContext } from '@talxis/frontend'
import { ProgressMeter, ProgressMeterLevel } from './ProgressMeter'
import { AT_RISK, BLOCKED, createProjectsProvider, ON_TRACK } from './projects'

const LEVELS: { [health: number]: ProgressMeterLevel } = { [ON_TRACK]: 'onTrack', [AT_RISK]: 'atRisk', [BLOCKED]: 'blocked' }

const Progress = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    const health = Number(useGridCell().getRecord().getValue('health'))
    const { formatting } = usePcfContext()
    return <ProgressMeter percent={percent} level={LEVELS[health]} text={formatting.formatPercent(percent / 100, 0)} />
}

const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(columnDefs => {
    const progress = columnDefs.find(columnDef => columnDef.colId === 'progress')
    if (progress) {
        progress.cellRendererParams = { ...progress.cellRendererParams, components: { columnControl: { onRender: () => <Progress /> } } }
        progress.context = { ...progress.context, alignment: 'left' }
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProjectsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
