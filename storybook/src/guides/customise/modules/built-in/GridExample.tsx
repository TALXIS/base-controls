import React from 'react'
import { createAggregationModule, createEditingModule, createFilteringModule, createGroupingModule, createRowSelectionModule, createSortingModule, DatasetControl, Grid, IGridModule } from '@talxis/frontend'
import { DefaultButton, Stack } from '@fluentui/react'
import { loadOrders } from './orders'

const FEATURES: { key: string; text: string; iconName: string; createModule: () => IGridModule }[] = [
    { key: 'grouping', text: 'Grouping', iconName: 'GroupList', createModule: () => createGroupingModule({ defaultExpandedLevel: 0 }) },
    { key: 'totals', text: 'Totals', iconName: 'Calculator', createModule: () => createAggregationModule() },
    { key: 'selection', text: 'Selection', iconName: 'CheckboxComposite', createModule: () => createRowSelectionModule({ mode: 'multiple' }) },
    { key: 'editing', text: 'Editing', iconName: 'Edit', createModule: () => createEditingModule() },
    { key: 'sorting', text: 'Sorting', iconName: 'Sort', createModule: () => createSortingModule() },
    { key: 'filtering', text: 'Filtering', iconName: 'Filter', createModule: () => createFilteringModule() },
]

const ALL = FEATURES.map(feature => feature.key)

const GridExample = () => {
    const [enabled, setEnabled] = React.useState(ALL)
    const modules = FEATURES.filter(feature => enabled.includes(feature.key)).map(feature => feature.createModule())
    const toggle = (key: string) => setEnabled(enabled.includes(key) ? enabled.filter(candidate => candidate !== key) : [...enabled, key])
    const onLoad = () => loadOrders({ isGrouped: enabled.includes('grouping'), isTotalled: enabled.includes('totals') })

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
            {FEATURES.map(({ key, text, iconName }) => <DefaultButton key={key} text={text} iconProps={{ iconName }} toggle checked={enabled.includes(key)} onClick={() => toggle(key)} />)}
            <DefaultButton text='All off' onClick={() => setEnabled([])} disabled={enabled.length === 0} />
        </Stack>
        {/* modules are read at mount */}
        <DatasetControl.Root key={enabled.join()} onLoad={onLoad} height={enabled.includes('grouping') ? '560px' : '430px'}>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={modules} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
