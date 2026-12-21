import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { createRoomsProvider } from './rooms'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createRoomsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            {/* the range and its total as plain text, with no pager beside it */}
            <DatasetControl.PageSizeSwitcher enablePageSizeChange={false} />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
