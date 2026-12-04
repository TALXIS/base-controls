import React from 'react'
import { ProgressIndicator } from '@fluentui/react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const GridExample = () => {
    const [progress, setProgress] = React.useState({ done: 0, total: 0 })

    React.useEffect(() => {
        const update = () => {
            const items = provider.getRecords()
            setProgress({ done: items.filter(item => item.getValue('completed') === '1').length, total: items.length })
        }
        const removers = [
            provider.addEventListener('onNewDataLoaded', update),
            provider.addEventListener('onAfterRecordSaved', update),
            provider.addEventListener('onAfterRecordsDeleted', update),
        ]
        update()
        return () => removers.forEach(remove => remove())
    }, [])

    return <div>
        <ProgressIndicator label={`${progress.done} of ${progress.total} done`} percentComplete={progress.total ? progress.done / progress.total : 0} />
        <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
            <DatasetControl.Body>
                <Checklist fieldMapping={FIELD_MAPPING} />
            </DatasetControl.Body>
        </DatasetControl>
    </div>
}
