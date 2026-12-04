import React from 'react'
import { ClientSideGrid, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

const DEFAULT_VIEW_KEY = 'guide.tickets.defaultView'

//stands in for your server, which keeps each user's default
const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => {
        const defaultViewId = localStorage.getItem(DEFAULT_VIEW_KEY) ?? 'open'
        return VIEWS.map(view => ({ ...view, default: view.id === defaultViewId }))
    },
    getView,
    setDefaultView: async viewId => localStorage.setItem(DEFAULT_VIEW_KEY, viewId),
})

const GridExample = () => <DatasetControl onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher enableSetDefault />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl>
