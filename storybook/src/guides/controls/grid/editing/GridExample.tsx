import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createInvoicesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
