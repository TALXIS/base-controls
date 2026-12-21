import React from 'react'
import { createEditingModule, DatasetControl, Grid, IGrid } from '@talxis/base-controls'
import { ProgressCell } from './ProgressCell'
import { createProjectsProvider } from './projects'

const STEP = 10

const onSetup = (grid: IGrid) => {
    const fields = grid.fields
    grid.columns.hooks.definitions.add(columnDefs => {
        const progress = columnDefs.find(columnDef => columnDef.colId === 'progress')
        if (progress) {
            progress.cellRenderer = ProgressCell
            progress.context = { ...progress.context, alignment: 'left' }
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'progress' && Number(record.getValue('progress')) < 100) {
            result.commands.push({
                key: 'step',
                text: `Add ${STEP} %`,
                iconName: 'Add',
                iconOnly: true,
                title: `Add ${STEP} %`,
                onExecute: () => fields.get(record, 'progress').setValue(Math.min(Number(record.getValue('progress')) + STEP, 100)),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProjectsProvider() })} height='420px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
