import React from 'react'
import { Grid, createLocalStorageUserQueriesModule, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'guide.tickets.myViews' })

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} modules={[userViews]}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
