import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createExpensesProvider } from './expenses'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createExpensesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
