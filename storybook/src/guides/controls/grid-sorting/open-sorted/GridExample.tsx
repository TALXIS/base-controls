import React from 'react'
import { ClientSideGrid, createFilteringModule, createSortingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/client-libraries'
import { createDealsProvider } from './deals'

const LOST = 5
const DESCENDING = 1

//set before the provider loads, so the first page comes sorted and filtered
const loadDeals = async (): Promise<IDatasetControlStore> => {
    const provider = createDealsProvider()
    provider.setSorting([{ name: 'value', sortDirection: DESCENDING }])
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.NotIn.Value, value: [String(LOST)] }] })
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadDeals}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl>
