import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, LabelsProvider, sortChecklistProvider } from '@talxis/base-controls'
import { createStepsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createStepsProvider()

const LABELS = {
    'checklist.newItemPlaceholder': 'Add a step...',
    'checklist.markItemFinished': 'Mark the step as done',
    'checklist.deleteItem': 'Remove the step',
    'checklist.confirmDialog.deleteItem.text': 'Remove this step from the recipe?',
}

const GridExample = () => <LabelsProvider labels={LABELS}>
    <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
        <DatasetControl.Body>
            <Checklist.Root fieldMapping={FIELD_MAPPING} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</LabelsProvider>
