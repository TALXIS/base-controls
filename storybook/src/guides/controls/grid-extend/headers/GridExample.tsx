import React from 'react'
import { Icon } from '@fluentui/react'
import { ClientSideGrid, createSortingModule, DatasetControl, GRID_MODULE_PRIORITY, IGrid } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/client-libraries'
import { createDealsProvider } from './deals'

const FORECAST_COLUMNS = ['value', 'probability']

const STAGE_FILTERS = [
    { key: 'open', text: 'Open deals', stages: ['1', '2', '3'] },
    { key: 'won', text: 'Won deals', stages: ['4'] },
    { key: 'lost', text: 'Lost deals', stages: ['5'] },
]

const onSetup = (grid: IGrid) => {
    const provider = grid.services.get('provider')
    const headers = grid.services.get('columns').headers
    const showStages = (stages: string[] | null) => {
        provider.setFiltering(stages ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.In.Value, value: stages }] } : null)
        provider.refresh()
    }
    const getShownStages = () => provider.getFiltering()?.conditions.find(condition => condition.attributeName === 'stage')?.value

    headers.hooks.theme.add((builder, header) => {
        if (FORECAST_COLUMNS.includes(header.getColumn()?.name ?? '')) {
            builder.tint('#0078d4')
        }
    })
    headers.hooks.adornments.add((adornments, header) => {
        if (header.getColumn()?.name === 'probability') {
            adornments.push({ key: 'help', placement: 'suffix', title: 'set by the stage', onRender: () => <Icon iconName='Info' /> })
        }
    })
    headers.hooks.menuSections.add((sections, header) => {
        if (header.getColumn()?.name !== 'stage') {
            return
        }
        const shown = JSON.stringify(getShownStages())
        sections.push({
            key: 'show',
            title: 'Show',
            commands: [
                ...STAGE_FILTERS.map(filter => ({ key: filter.key, text: filter.text, checked: shown === JSON.stringify(filter.stages), onExecute: () => showStages(filter.stages) })),
                { key: 'all', text: 'All deals', checked: !getShownStages(), onExecute: () => showStages(null) },
            ],
        })
    }, GRID_MODULE_PRIORITY.sorting + 1)
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl>
