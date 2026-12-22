import React from 'react'
import { DatasetControl, Grid, useDatasetControl } from '@talxis/frontend'
import { IPeopleViewData, loadPeople } from './people'
import { PeopleCards } from './PeopleCards'

//the open view says how its records are drawn
const People = () => {
    const layout = useDatasetControl<IPeopleViewData>().getView()?.data?.layout
    if (layout === 'list') {
        return <Grid.ClientSide enableOptionSetColors />
    }
    return <DatasetControl.EmptyState><PeopleCards /></DatasetControl.EmptyState>
}

const GridExample = () => <DatasetControl.Root onLoad={loadPeople}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <People />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
