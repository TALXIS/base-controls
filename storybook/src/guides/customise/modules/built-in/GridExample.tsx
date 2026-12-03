import React from 'react'
import { ClientSideGrid, createAggregationModule, createEditingModule, createFilteringModule, createGroupingModule, createRowSelectionModule, createSortingModule, DatasetControl, IGridModule } from '@talxis/base-controls'
import { Checkbox, Stack } from '@fluentui/react'
import { loadDeals } from './deals'

const FEATURES: { key: string; text: string; createModule: () => IGridModule }[] = [
    { key: 'selection', text: 'Row selection', createModule: () => createRowSelectionModule({ mode: 'multiple' }) },
    { key: 'editing', text: 'Editing', createModule: () => createEditingModule() },
    { key: 'sorting', text: 'Sorting', createModule: () => createSortingModule() },
    { key: 'filtering', text: 'Filtering', createModule: () => createFilteringModule() },
    { key: 'grouping', text: 'Grouping', createModule: () => createGroupingModule() },
    { key: 'aggregation', text: 'Totals', createModule: () => createAggregationModule() },
]

const GridExample = () => {
    const [enabled, setEnabled] = React.useState(['selection', 'sorting'])
    const modules = FEATURES.filter(feature => enabled.includes(feature.key)).map(feature => feature.createModule())

    const toggle = (key: string, checked: boolean) => setEnabled(checked ? [...enabled, key] : enabled.filter(candidate => candidate !== key))

    return <>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }} style={{ marginBottom: 12 }}>
            {FEATURES.map(feature => <Checkbox key={feature.key} label={feature.text} checked={enabled.includes(feature.key)} onChange={(_, checked) => toggle(feature.key, !!checked)} />)}
        </Stack>
        {/* modules are read at mount */}
        <DatasetControl key={enabled.join()} onLoad={loadDeals} height='460px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors modules={modules} />
            </DatasetControl.Body>
        </DatasetControl>
    </>
}
