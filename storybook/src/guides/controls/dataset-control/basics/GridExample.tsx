import React from 'react'
import { ClientSideGrid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/client-libraries'
import { TICKET_COLUMNS, TICKETS } from './tickets'

//called on every load, so it builds a new provider over the same rows
const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket' },
        columns: TICKET_COLUMNS,
    }),
})

const GridExample = () => <DatasetControl onLoad={loadTickets} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>
