import React from 'react'
import { Grid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/base-controls/data'
import { TICKET_COLUMNS, TICKETS } from './tickets'

//a new provider for every load, over the same rows
const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket' },
        columns: TICKET_COLUMNS,
    }),
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} height='420px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
