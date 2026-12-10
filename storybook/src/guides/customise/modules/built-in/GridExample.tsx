import React from 'react'
import { Grid, createAggregationModule, createEditingModule, createFilteringModule, createGroupingModule, createRowSelectionModule, createSortingModule, DatasetControl, IGridModule } from '@talxis/base-controls'
import { DefaultButton, Stack } from '@fluentui/react'
import { loadOrders } from './orders'

const FEATURES: { key: string; text: string; iconName: string; createModule: () => IGridModule }[] = [
    { key: 'selection', text: 'Selection', iconName: 'CheckboxComposite', createModule: () => createRowSelectionModule({ mode: 'multiple' }) },
    { key: 'editing', text: 'Editing', iconName: 'Edit', createModule: () => createEditingModule() },
    { key: 'sorting', text: 'Sorting', iconName: 'Sort', createModule: () => createSortingModule() },
    { key: 'filtering', text: 'Filtering', iconName: 'Filter', createModule: () => createFilteringModule() },
    { key: 'grouping', text: 'Grouping', iconName: 'GroupList', createModule: () => createGroupingModule({ defaultExpandedLevel: 0 }) },
    { key: 'aggregation', text: 'Totals', iconName: 'Calculator', createModule: () => createAggregationModule() },
]

const GridExample = () => {
    const [enabled, setEnabled] = React.useState(['selection', 'sorting', 'grouping', 'aggregation'])
    const modules = FEATURES.filter(feature => enabled.includes(feature.key)).map(feature => feature.createModule())

    const toggle = (key: string) => setEnabled(enabled.includes(key) ? enabled.filter(candidate => candidate !== key) : [...enabled, key])

    const onLoad = () => loadOrders({ isGrouped: enabled.includes('grouping'), isTotalled: enabled.includes('aggregation') })

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
            {FEATURES.map(feature => <DefaultButton
                key={feature.key}
                text={feature.text}
                iconProps={{ iconName: feature.iconName }}
                toggle
                checked={enabled.includes(feature.key)}
                onClick={() => toggle(feature.key)} />)}
        </Stack>
        {/* modules are read at mount */}
        <DatasetControl.Root key={enabled.join()} onLoad={onLoad} height='620px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={modules} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
