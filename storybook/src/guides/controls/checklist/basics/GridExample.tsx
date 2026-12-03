import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const GridExample = () => {
    const [progress, setProgress] = React.useState('')

    React.useEffect(() => {
        const update = () => {
            const items = provider.getRecords()
            setProgress(`${items.filter(item => item.getValue('completed') === '1').length} of ${items.length} done`)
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
        <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='320px'>
            <DatasetControl.Body>
                <Checklist fieldMapping={FIELD_MAPPING} />
            </DatasetControl.Body>
        </DatasetControl>
        <p>{progress}</p>
    </div>
}
