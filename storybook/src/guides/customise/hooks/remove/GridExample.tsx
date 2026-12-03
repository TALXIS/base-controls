import React from 'react'
import { ClientSideGrid, DatasetControl, IGrid } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadDeals } from './deals'

const BIG_DEAL = 25000

const GridExample = () => {
    const gridRef = React.useRef<IGrid>()
    const removeHighlightRef = React.useRef<() => void>()
    const [isHighlighted, setIsHighlighted] = React.useState(false)

    const highlight = (grid: IGrid) => grid.services.get('cells').hooks.theme.add((builder, { record, columnName }) => {
        if (columnName === 'value' && Number(record.getValue('value')) >= BIG_DEAL) {
            builder.tint('#8764b8', 'strong')
        }
    })

    const onChange = (checked: boolean) => {
        const grid = gridRef.current!
        removeHighlightRef.current?.()
        removeHighlightRef.current = checked ? highlight(grid) : undefined
        //cells are drawn again only when asked
        grid.services.get('cells').render({ columnNames: ['value'] })
        setIsHighlighted(checked)
    }

    return <>
        <Toggle label='Highlight deals over 25,000' inlineLabel checked={isHighlighted} onChange={(_, checked) => onChange(!!checked)} />
        <DatasetControl onLoad={loadDeals} height='340px'>
            <DatasetControl.Body>
                <ClientSideGrid onSetup={grid => { gridRef.current = grid }} enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </>
}
