import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }
const ME = 'Leo Brandt'

const provider = createItemsProvider()

const addAssignToMe = (grid: IGrid) => {
    grid.cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'owner' && grid.modules.find('checklist')?.isItem(record) && !record.getValue('owner')) {
            result.commands.push({
                key: 'assign',
                text: 'Assign to me',
                iconName: 'AddFriend',
                onExecute: () => grid.fields.get(record, 'owner').setValue(ME),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={addAssignToMe} />
    </DatasetControl.Body>
</DatasetControl.Root>
