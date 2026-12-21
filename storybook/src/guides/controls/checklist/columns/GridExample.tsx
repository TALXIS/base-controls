import React from 'react'
import dayjs from 'dayjs'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const tintOverdueDates = (grid: IGrid) => {
    grid.cells.hooks.theme.add((builder, { record, columnName }) => {
        const isCompleted = grid.modules.find('checklist')?.isCompleted(record)
        if (columnName === 'duedate' && !isCompleted && dayjs(record.getValue('duedate')).isBefore(dayjs(), 'day')) {
            builder.tint('#d13438')
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={tintOverdueDates} />
    </DatasetControl.Body>
</DatasetControl.Root>
