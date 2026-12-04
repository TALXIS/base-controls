import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createFinishedRowsModule } from './finishedRows'
import { isDone, loadTickets } from './tickets'

const GridExample = () => <DatasetControl onLoad={loadTickets} height='260px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule(), createFinishedRowsModule({ isFinished: isDone, editableColumns: ['status'] })]} />
    </DatasetControl.Body>
</DatasetControl>
