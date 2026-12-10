import React from 'react'
import { Grid, createSortingModule, DatasetControl, LabelsProvider } from '@talxis/base-controls'
import { loadProducts } from './products'

//a new object on every render rebuilds every label
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a coffee or a tea...',
    'ribbon.refresh': 'Reload',
    'gridSorting.sortTextAscending': 'A first',
    'gridSorting.sortTextDescending': 'Z first',
    'grid.noRecordsFound': 'Nothing on the shelf by that name.',
}

const GridExample = () => <LabelsProvider labels={WORDING}>
    <DatasetControl.Root onLoad={loadProducts} height='370px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</LabelsProvider>
