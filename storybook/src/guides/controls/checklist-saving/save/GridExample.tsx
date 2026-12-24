import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { Checklist, createEditingModule, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/frontend'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

//without auto-save, changes wait for Save in the ribbon
const modules = [createEditingModule()]

const GridExample = () => {
    const [saved, setSaved] = React.useState<string[]>([])

    React.useEffect(() => provider.addEventListener('onAfterRecordSaved', result => {
        const name = provider.getRecordsMap()[result.recordId]?.getValue('name')
        setSaved(names => [...names, name])
    }), [])

    return <Stack tokens={{ childrenGap: 8 }}>
        <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon enableRefresh={false} />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Checklist.Root fieldMapping={FIELD_MAPPING} modules={modules} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <MessageBar>Saved: {saved.length ? saved.join(', ') : 'nothing yet'}</MessageBar>
    </Stack>
}
