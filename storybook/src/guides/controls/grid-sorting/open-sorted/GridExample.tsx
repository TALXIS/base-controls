import React from 'react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl, IDatasetControlStore } from '@talxis/frontend'
import { Operators, Type } from '@talxis/frontend/data'
import { createInvoicesProvider } from './invoices'

const PAID = 3
const ASCENDING = 0

//set before the provider loads, so the first page comes sorted and filtered
const loadInvoices = async (): Promise<IDatasetControlStore> => {
    const provider = createInvoicesProvider()
    provider.setSorting([{ name: 'due', sortDirection: ASCENDING }])
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.NotIn.Value, value: [String(PAID)] }] })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices} height='390px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
