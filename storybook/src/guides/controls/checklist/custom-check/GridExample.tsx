import React from 'react'
import { Icon } from '@fluentui/react'
import { Checklist, DatasetControl, IChecklistFieldMapping, ICompletionCellComponents, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const components: ICompletionCellComponents = {
    checkbox: {
        onRenderCheck: props => <Icon
            iconName={props.checked ? 'FavoriteStarFill' : 'FavoriteStar'}
            className={props.className}
            style={{ fontSize: 18, color: props.checked ? '#c19c00' : undefined }} />,
    },
}

const showStars = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(colDefs => {
        const completed = colDefs.find(colDef => colDef.colId === FIELD_MAPPING.completed)
        if (completed) {
            completed.cellRendererParams = { ...completed.cellRendererParams, components }
        }
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='320px'>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} onSetup={showStars} />
    </DatasetControl.Body>
</DatasetControl>
