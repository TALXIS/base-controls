import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createOrdersProvider(5) })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher pageSizes={[5, 10, 20]} />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
