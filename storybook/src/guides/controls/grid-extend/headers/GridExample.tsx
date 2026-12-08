import React from 'react'
import { Icon } from '@fluentui/react'
import { ClientSideGrid, createSortingModule, DatasetControl, GRID_MODULE_PRIORITY, IGrid } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createProductsProvider } from './products'

const STOCK_COLUMNS = ['stock', 'reorder', 'delivery']

const CATEGORIES = [
    { key: 'paper', text: 'Only paper', value: '1' },
    { key: 'writing', text: 'Only writing', value: '2' },
    { key: 'desk', text: 'Only desk', value: '3' },
    { key: 'tech', text: 'Only tech', value: '4' },
]

const onSetup = (grid: IGrid) => {
    const provider = grid.services.get('provider')
    const headers = grid.services.get('columns').headers
    const showCategory = (value: string | null) => {
        provider.setFiltering(value ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'category', conditionOperator: Operators.Equal.Value, value }] } : null)
        provider.refresh()
    }
    const getShownCategory = () => provider.getFiltering()?.conditions.find(condition => condition.attributeName === 'category')?.value

    headers.hooks.theme.add((builder, header) => {
        if (STOCK_COLUMNS.includes(header.getColumn()?.name ?? '')) {
            builder.tint('#038387')
        }
    })
    headers.hooks.adornments.add((adornments, header) => {
        if (header.getColumn()?.name === 'reorder') {
            adornments.push({ key: 'help', placement: 'suffix', title: 'restocked below this', onRender: () => <Icon iconName='Info' /> })
        }
    })
    headers.hooks.menuSections.add((sections, header) => {
        if (header.getColumn()?.name !== 'category') {
            return
        }
        const shown = getShownCategory()
        sections.push({
            key: 'show',
            title: 'Show',
            commands: [
                ...CATEGORIES.map(category => ({ key: category.key, text: category.text, checked: shown === category.value, onExecute: () => showCategory(category.value) })),
                { key: 'all', text: 'Every category', checked: !shown, onExecute: () => showCategory(null) },
            ],
        })
    }, GRID_MODULE_PRIORITY.sorting + 1)
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
