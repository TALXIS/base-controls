import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl, useDataProviderEvents, usePcfContext } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const LastRequest = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onLoading'])
    const { formatting } = usePcfContext()
    if (provider.isLoading()) {
        return <Text>Asking the server…</Text>
    }
    const getLabel = (columnName: string) => provider.getColumnsMap()[columnName]?.displayName ?? columnName
    const sorting = provider.getSorting().map(sort => `${getLabel(sort.name)} ${sort.sortDirection === 1 ? 'descending' : 'ascending'}`)
    const filters = provider.getFiltering()?.conditions.map(condition => getLabel(condition.attributeName)) ?? []
    const search = provider.getSearchQuery()
    const parts = [
        `page ${provider.getPaging().pageNumber} of ${formatting.formatInteger(provider.getPaging().totalResultCount)} orders`,
        sorting.length > 0 ? `sorted by ${sorting.join(', ')}` : '',
        filters.length > 0 ? `filtered by ${filters.join(', ')}` : '',
        search ? `searching for "${search}"` : '',
    ]
    return <Text>Last asked for {parts.filter(part => part).join(', ')}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createOrdersProvider() })} height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <LastRequest />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
