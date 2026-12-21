import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const SearchResult = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const query = provider.getSearchQuery()
    const count = provider.getPaging().totalResultCount
    if (!query) {
        return <Text>{count} products</Text>
    }
    return <Text>{count === 1 ? `1 product matches "${query}"` : `${count} products match "${query}"`}</Text>
}

const loadProducts = async (): Promise<IDatasetControlStore> => {
    const provider = createProductsProvider()
    provider.setSearchQuery('Paper')
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadProducts}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SearchResult />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
