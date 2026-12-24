import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/frontend'
import { createInvoicesProvider } from './invoices'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon enableRefresh={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
