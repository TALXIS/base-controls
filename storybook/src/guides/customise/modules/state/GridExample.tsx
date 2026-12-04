import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createBudgetModule } from './budget'
import { loadExpenses } from './expenses'

const GridExample = () => <DatasetControl onLoad={loadExpenses} height='390px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule(), createBudgetModule({ limit: 6000, columnName: 'amount' })]} />
    </DatasetControl.Body>
</DatasetControl>
