import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl, ICellRendererComponents, IGrid, IGridValueRenderer, useTheme } from '@talxis/base-controls'
import { loadDeals } from './deals'

const ProbabilityBar = (props: IGridValueRenderer) => {
    const { palette } = useTheme()
    const probability = Number(props.parameters.value.raw ?? 0)
    return <div className={props.className} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}>
        <div style={{ flex: 1, height: 6, borderRadius: 3, background: palette.neutralLighter }}>
            <div style={{ width: `${probability}%`, height: '100%', borderRadius: 3, background: palette.themePrimary }} />
        </div>
        <span style={{ minWidth: 36, textAlign: 'right' }}>{probability}%</span>
    </div>
}

const PROBABILITY_CELL: ICellRendererComponents = {
    columnControl: {
        //the default keeps the input while the cell is being edited
        onRender: (props, defaultRender) => props.parameters.CellType.raw === 'editor' ? defaultRender(props) : <ProbabilityBar {...props} />,
    },
}

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
        columnDefs.find(colDef => colDef.colId === 'probability')!.cellRendererParams = { components: PROBABILITY_CELL }
    })
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='340px'>
    <DatasetControl.Body>
        <ClientSideGrid onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
