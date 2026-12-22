import React from 'react'
import { Text } from '@fluentui/react'
import { DatasetControl, Grid, useDataProviderEvents } from '@talxis/frontend'
import { loadPeople } from './people'

const SearchResult = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const count = provider.getPaging().totalResultCount
    const people = count === 1 ? '1 person' : `${count} people`
    return <Text variant='mediumPlus'>{provider.getSearchQuery() ? `${people} found` : people}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={loadPeople} height='420px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <SearchResult />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide />
    </DatasetControl.Body>
</DatasetControl.Root>
