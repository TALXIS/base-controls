import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import dayjs from 'dayjs'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = {
    name: 'name',
    stackRank: 'stackrank',
    completed: 'completed',
}

const tintOverdueDates = (grid: IGrid) => {
    grid.services.get('cells').hooks.theme.add((builder, { record, columnName }) => {
        const isCompleted = grid.modules.find('checklist')?.isCompleted(record)
        if (columnName === 'duedate' && !isCompleted && dayjs(record.getValue('duedate')).isBefore(dayjs(), 'day')) {
            builder.tint('#d13438')
        }
    })
}

export const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(createItemsProvider(), FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} onSetup={tintOverdueDates} />
    </DatasetControl.Body>
</DatasetControl>
