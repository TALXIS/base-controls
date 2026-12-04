import React from 'react'
import { ClientSideGrid, createLocalStorageUserQueriesModule, createSortingModule, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

//names what each view keeps besides its columns
declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        searchQuery: string
    }
}

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'guide.tickets.searchViews' })

const onSetup = (control: IDatasetControl) => control.modules.observe('userQueries', userQueries => {
    const getProvider = () => control.services.find('provider')
    const removers = [
        userQueries.saveWithView('filtering', () => getProvider()?.getFiltering(), (filtering, provider) => provider.setFiltering(filtering)),
        userQueries.saveWithView('sorting', () => getProvider()?.getSorting(), (sorting, provider) => provider.setSorting(sorting)),
        userQueries.saveWithView('searchQuery', () => getProvider()?.getSearchQuery(), (query, provider) => provider.setSearchQuery(query)),
    ]
    return () => removers.forEach(remove => remove())
})

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl onLoad={loadTickets} modules={[userViews]} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
