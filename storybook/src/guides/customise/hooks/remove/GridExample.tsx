import React from 'react'
import { ClientSideGrid, DatasetControl, IGrid } from '@talxis/base-controls'
import { Stack, SwatchColorPicker, Toggle } from '@fluentui/react'
import { isOverTarget, loadStores } from './stores'

const COLOURS = [
    { id: 'green', label: 'Green', color: '#107c10' },
    { id: 'blue', label: 'Blue', color: '#0078d4' },
    { id: 'purple', label: 'Purple', color: '#8764b8' },
    { id: 'orange', label: 'Orange', color: '#ca5010' },
]

const highlight = (grid: IGrid, hue: string) => grid.services.get('cells').hooks.theme.add((builder, { record, columnName, row }) => {
    if (row === 'record' && isOverTarget(record)) {
        builder.tint(hue, columnName === 'sales' ? 'strong' : 'subtle')
    }
})

const GridExample = () => {
    const gridRef = React.useRef<IGrid>()
    const removeHighlightRef = React.useRef<() => void>()
    const [isOn, setIsOn] = React.useState(true)
    const [hue, setHue] = React.useState(COLOURS[0].color)

    const onSetup = (grid: IGrid) => {
        gridRef.current = grid
        removeHighlightRef.current = isOn ? highlight(grid, hue) : undefined
    }

    const apply = (on: boolean, color: string) => {
        const grid = gridRef.current!
        removeHighlightRef.current?.()
        removeHighlightRef.current = on ? highlight(grid, color) : undefined
        //cells are drawn again only when asked
        grid.services.get('cells').render()
        setIsOn(on)
        setHue(color)
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
            <Toggle label='Highlight stores over target' inlineLabel checked={isOn} onChange={(_, checked) => apply(!!checked, hue)} styles={{ root: { marginBottom: 0 } }} />
            <SwatchColorPicker
                columnCount={COLOURS.length}
                cellShape='circle'
                cellHeight={24}
                cellWidth={24}
                colorCells={COLOURS}
                selectedId={COLOURS.find(colour => colour.color === hue)?.id}
                disabled={!isOn}
                onChange={(_, id, color) => color && apply(true, color)} />
        </Stack>
        <DatasetControl onLoad={loadStores} height='260px'>
            <DatasetControl.Body>
                <ClientSideGrid onSetup={onSetup} />
            </DatasetControl.Body>
        </DatasetControl>
    </Stack>
}
