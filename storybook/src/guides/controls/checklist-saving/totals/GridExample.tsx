import React from 'react'
import { Checklist, createAggregationModule, createEditingModule, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()
provider.aggregation.addAggregation({ columnName: 'estimate', alias: 'estimate_sum', aggregationFunction: 'sum' })

const modules = [createEditingModule({ enableAutoSave: true }), createAggregationModule()]

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} modules={modules} />
    </DatasetControl.Body>
</DatasetControl.Root>
