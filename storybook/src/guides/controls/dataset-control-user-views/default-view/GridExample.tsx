import React from 'react'
import { ClientSideGrid, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createStoresProvider } from './stores'
import { getView, VIEWS } from './views'

const DEFAULT_VIEW_KEY = 'guide.stores.defaultView'

//stands in for your server, which keeps each user's default
const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createStoresProvider(),
    getViews: async () => {
        const defaultViewId = localStorage.getItem(DEFAULT_VIEW_KEY) ?? 'sunday'
        return VIEWS.map(view => ({ ...view, default: view.id === defaultViewId }))
    },
    getView,
    setDefaultView: async viewId => localStorage.setItem(DEFAULT_VIEW_KEY, viewId),
})

const GridExample = () => <DatasetControl onLoad={loadStores}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher enableSetDefault />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid />
    </DatasetControl.Body>
</DatasetControl>
