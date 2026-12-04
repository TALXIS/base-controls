import React from 'react'
import { ClientSideGrid, createSortingModule, DatasetControl, LabelsProvider } from '@talxis/base-controls'
import { loadProducts } from './products'

//a new object on every render rebuilds every label
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a coffee, a tea or a supplier...',
    'ribbon.refresh': 'Reload',
    'gridSorting.sortTextAscending': 'A first',
    'gridSorting.sortTextDescending': 'Z first',
    'grid.noRecordsFound': 'Nothing on the shelf by that name.',
}

const GridExample = () => <LabelsProvider labels={WORDING}>
    <DatasetControl onLoad={loadProducts} height='320px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <ClientSideGrid enableOptionSetColors modules={[createSortingModule()]} />
        </DatasetControl.Body>
    </DatasetControl>
</LabelsProvider>
