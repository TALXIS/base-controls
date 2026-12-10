import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createExpensesProvider } from './expenses'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createExpensesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
