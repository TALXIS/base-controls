import React from 'react'
import { Text } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'

const SearchResult = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const query = provider.getSearchQuery()
    const count = provider.getPaging().totalResultCount
    if (!query) {
        return <Text>{count} tickets</Text>
    }
    return <Text>{count === 1 ? `1 ticket matches "${query}"` : `${count} tickets match "${query}"`}</Text>
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createTicketsProvider() })} height='429px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SearchResult />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
