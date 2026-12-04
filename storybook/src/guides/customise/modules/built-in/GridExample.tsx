import React from 'react'
import { ClientSideGrid, createAggregationModule, createEditingModule, createFilteringModule, createGroupingModule, createRowSelectionModule, createSortingModule, DatasetControl, IGridModule } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack } from '@fluentui/react'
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
            {FEATURES.map(feature => {
                const isOn = enabled.includes(feature.key)
                const Button = isOn ? PrimaryButton : DefaultButton
                return <Button key={feature.key} text={feature.text} iconProps={{ iconName: isOn ? 'CheckMark' : feature.iconName }} styles={{ root: { borderRadius: 16 } }} onClick={() => toggle(feature.key)} />
            })}
        </Stack>
        {/* modules are read at mount */}
        <DatasetControl key={enabled.join()} onLoad={onLoad} height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors modules={modules} />
            </DatasetControl.Body>
        </DatasetControl>
    </Stack>
}
