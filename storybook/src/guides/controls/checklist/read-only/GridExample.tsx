import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='280px'>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} modules={[]} />
    </DatasetControl.Body>
</DatasetControl>
