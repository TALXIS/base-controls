import React from 'react'
import { DatasetControl, Grid, IGrid } from '@talxis/frontend'
import { Toggle } from '@fluentui/react'
import { COMMANDS, loadDeals } from './deals'
import { CHANCE_CELL, ICONS_ONLY, OWNER_CELL, PREVIOUS_AND_NEXT, VIEWS_AS_TABS } from './slots'

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const columnDef of columnDefs) {
            const components = columnDef.colId === 'chance' ? CHANCE_CELL : columnDef.colId === 'owner' ? OWNER_CELL : undefined
            columnDef.cellRendererParams = { ...columnDef.cellRendererParams, components }
        }
    })
}

const GridExample = () => {
    const [isOurs, setIsOurs] = React.useState(true)

    return <>
        <Toggle label='Your slots' inlineLabel checked={isOurs} onChange={(_, checked) => setIsOurs(!!checked)} />
        <DatasetControl.Root key={`${isOurs}`} onLoad={loadDeals} height='390px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher components={isOurs ? VIEWS_AS_TABS : undefined} />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={() => COMMANDS} components={isOurs ? ICONS_ONLY : undefined} />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors onSetup={isOurs ? onSetup : undefined} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination components={isOurs ? PREVIOUS_AND_NEXT : undefined} />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </>
}
