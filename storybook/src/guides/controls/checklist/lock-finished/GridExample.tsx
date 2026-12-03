import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const LOCKED_WHEN_DONE = [FIELD_MAPPING.name, 'owner', 'duedate']

const lockFinishedItems = (grid: IGrid) => {
    grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { record, columnName }) => {
        if (LOCKED_WHEN_DONE.includes(columnName) && grid.modules.find('checklist')?.isCompleted(record)) {
            result.isLocked = true
        }
    }))
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='320px'>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} onSetup={lockFinishedItems} />
    </DatasetControl.Body>
</DatasetControl>
