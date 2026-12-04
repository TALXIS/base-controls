import React from 'react'
import { Checklist, createEditingModule, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

//without auto-save, changes wait for Save in the ribbon
const modules = [createEditingModule()]

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} modules={modules} />
    </DatasetControl.Body>
</DatasetControl>
