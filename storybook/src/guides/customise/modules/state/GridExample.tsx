import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createBudgetModule } from './budget'
import { loadExpenses } from './expenses'

const GridExample = () => <DatasetControl.Root onLoad={loadExpenses} height='390px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createBudgetModule({ limit: 6000, columnName: 'amount' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
