import React from 'react'
import { Icon } from '@fluentui/react'
import { Grid, createSortingModule, DatasetControl, IGrid } from '@talxis/frontend'
import { Operators, Type } from '@talxis/frontend/data'
import { createProductsProvider } from './products'

const STOCK_COLUMNS = ['stock', 'reorder', 'delivery']

const CATEGORIES = [
    { key: 'paper', text: 'Only paper', value: '1' },
    { key: 'writing', text: 'Only writing', value: '2' },
    { key: 'desk', text: 'Only desk', value: '3' },
    { key: 'tech', text: 'Only tech', value: '4' },
]

const onSetup = (grid: IGrid) => {
    const provider = grid.provider
    const headers = grid.columns.headers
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
            adornments.push({ key: 'help', placement: 'suffix', title: 'Order more when stock falls below this', onRender: () => <Icon iconName='Info' /> })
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
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProductsProvider() })} height='380px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
