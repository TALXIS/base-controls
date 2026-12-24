import { Checklist, DatasetControl, sortChecklistProvider, useDataProviderEvents } from '@talxis/frontend'
import type { IGrid } from '@talxis/frontend'
import type { IRecord } from '@talxis/frontend/data'
import { Text } from '@fluentui/react'
import dayjs from 'dayjs'
import { createJobsProvider, FIELD_MAPPING, getProgress } from './jobs'

const tintOverdue = (grid: IGrid) => {
    grid.cells.hooks.theme.add((builder, { record, columnName, value }) => {
        if (columnName === 'due' && value && !grid.modules.find('checklist')?.isCompleted(record) && dayjs(value as Date).isBefore(dayjs(), 'day')) {
            builder.tint(grid.fluentTheme.palette.red)
        }
    })
}

/** The starter's jobs, which report their progress to the starter. */
const loadJobs = async (starter: IRecord) => {
    const provider = createJobsProvider(starter.getRecordId())
    const updateProgress = () => {
        starter.setValue('progress', getProgress(starter.getRecordId()))
        starter.save()
    }
    provider.addEventListener('onAfterRecordSaved', updateProgress)
    provider.addEventListener('onAfterRecordsDeleted', () => {
        updateProgress()
        //keeps the order of the jobs
        provider.refresh()
    })
    return { provider: sortChecklistProvider(provider, FIELD_MAPPING) }
}

/** The jobs of the starter picked in the list around it. */
export const StarterChecklist = () => {
    const starters = useDataProviderEvents(['onNewDataLoaded', 'onRecordsSelected'])
    const starter = starters.getRecordsMap()[starters.getSelectedRecordIds()[0]]
    if (!starter) {
        return null
    }

    return <>
        <Text variant='large' as='h2'>Before {starter.getFormattedValue('name')} starts</Text>
        {/* the key loads the jobs again for another starter */}
        <DatasetControl.Root key={starter.getRecordId()} onLoad={() => loadJobs(starter)}>
            <DatasetControl.Body>
                <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={tintOverdue} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
