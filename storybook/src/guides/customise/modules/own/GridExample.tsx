import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createFinishedRowsModule } from './finishedRows'
import { isDone, loadTickets } from './tickets'

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} height='260px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createFinishedRowsModule({ isFinished: isDone, editableColumns: ['status'] })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
