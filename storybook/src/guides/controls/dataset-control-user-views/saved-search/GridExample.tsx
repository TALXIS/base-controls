import React from 'react'
import { Grid, createLocalStorageUserQueriesModule, createSortingModule, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'
import { getView, VIEWS } from './views'

//names what each view keeps besides its columns
declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        searchQuery: string
    }
}

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'guide.employees.searchViews' })

const onSetup = (control: IDatasetControl) => control.modules.observe('userQueries', userQueries => {
    //the values are read when the user saves a view, after the provider has loaded
    const removers = [
        userQueries.saveWithView('filtering', () => control.provider.getFiltering(), (filtering, provider) => provider.setFiltering(filtering)),
        userQueries.saveWithView('sorting', () => control.provider.getSorting(), (sorting, provider) => provider.setSorting(sorting)),
        userQueries.saveWithView('searchQuery', () => control.provider.getSearchQuery(), (query, provider) => provider.setSearchQuery(query)),
    ]
    return () => removers.forEach(remove => remove())
})

const loadEmployees = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createEmployeesProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees} modules={[userViews]} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
