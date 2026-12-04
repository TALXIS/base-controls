import React from 'react'
import { ClientSideGrid, DatasetControl } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createOrdersProvider(5) })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher pageSizes={[5, 10, 20]} />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
