import React from 'react'
import { Grid, IGridValueRenderer, useGridCell, useGridField, usePcfContext } from '@talxis/base-controls'
import { ProgressMeter, ProgressMeterLevel } from './ProgressMeter'
import { AT_RISK, BLOCKED } from './projects'

const getLevel = (health: number): ProgressMeterLevel => {
    switch (health) {
        case BLOCKED:
            return 'blocked'
        case AT_RISK:
            return 'atRisk'
        default:
            return 'onTrack'
    }
}

const Progress = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    const health = Number(useGridCell().getRecord().getValue('health'))
    const { formatting } = usePcfContext()
    return <ProgressMeter percent={percent} level={getLevel(health)} text={formatting.formatPercent(percent / 100, 0)} />
}

//the editor stays the default number input
const onRenderControl = (props: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) => props.parameters.CellType.raw === 'editor' ? defaultRender(props) : <Progress />

export const ProgressCell = (props: React.ComponentProps<typeof Grid.Cell.Renderer>) => <Grid.Cell.Field record={props.data} name={props.colDef!.colId!}>
    <Grid.Cell.Renderer {...props} components={{ ...props.components, columnControl: { onRender: onRenderControl } }} />
</Grid.Cell.Field>
