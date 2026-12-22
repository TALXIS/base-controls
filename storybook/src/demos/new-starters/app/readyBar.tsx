import { Field, useGridField, useTheme } from '@talxis/frontend'
import type { IGrid, IGridCellRendererComponents } from '@talxis/frontend'
import { mergeStyles } from '@fluentui/react'

const BAR_CLASS = mergeStyles({ alignSelf: 'center', padding: '0 9px' })

const ReadyBar = () => {
    const theme = useTheme()
    const percent = Number(useGridField()?.getValue() ?? 0)
    return <div className={BAR_CLASS}>
        <Field.Progress percent={percent} text={`${percent}%`} color={percent === 100 ? theme.semanticColors.successIcon : undefined} />
    </div>
}

const READY_COMPONENTS: IGridCellRendererComponents = { columnControl: { onRender: () => <ReadyBar /> } }

/** Draws the Ready column as a bar. */
export const drawReadyBar = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const ready = columnDefs.find(columnDef => columnDef.colId === 'progress')!
        ready.cellRendererParams = { ...ready.cellRendererParams, components: READY_COMPONENTS }
    })
}
