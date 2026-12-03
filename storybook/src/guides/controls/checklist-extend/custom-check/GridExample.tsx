import React from 'react'
import { css, Icon, mergeStyleSets } from '@fluentui/react'
import {
    Checklist, ChecklistUiNameCellComponents, DatasetControl, IChecklistFieldMapping, ICompletionCellComponents, IGrid,
    INameCellComponents, sortChecklistProvider,
} from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const styles = mergeStyleSets({
    star: { fontSize: 18 },
    filledStar: { fontSize: 18, color: '#c19c00' },
    finished: { opacity: 0.5 },
})

//a star looks like nothing the default draws, so the check is replaced
const completed: ICompletionCellComponents = {
    checkbox: {
        onRenderCheck: props => <Icon iconName={props.checked ? 'FavoriteStarFill' : 'FavoriteStar'} className={css(props.className, props.checked ? styles.filledStar : styles.star)} />,
    },
}

const name: INameCellComponents = {
    name: {
        onRender: props => ChecklistUiNameCellComponents.onRender({ ...props, className: css(props.className, props.isCompleted && styles.finished) }),
    },
}

const onSetup = (grid: IGrid) => {
    grid.services.get('columns').hooks.columnDefinitions.add(colDefs => {
        for (const colDef of colDefs) {
            if (colDef.colId === FIELD_MAPPING.completed) {
                colDef.cellRendererParams = { ...colDef.cellRendererParams, components: completed }
            }
            if (colDef.colId === FIELD_MAPPING.name) {
                colDef.cellRendererParams = { ...colDef.cellRendererParams, components: name }
            }
        }
    })
}

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl>
