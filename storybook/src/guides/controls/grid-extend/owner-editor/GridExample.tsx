import React from 'react'
import { createEditingModule, DatasetControl, Grid, IGrid } from '@talxis/frontend'
import { AssigneePicker } from './AssigneePicker'
import { createTicketsProvider } from './tickets'

const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(columnDefs => {
    const assignee = columnDefs.find(columnDef => columnDef.colId === 'assignee')
    if (assignee) {
        assignee.cellEditorParams = { ...assignee.cellEditorParams, components: { columnControl: { onRender: () => <AssigneePicker /> } } }
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createTicketsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
