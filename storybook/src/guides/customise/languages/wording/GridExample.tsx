import React from 'react'
import { ClientSideGrid, createSortingModule, DatasetControl, LabelsProvider } from '@talxis/base-controls'
import { loadStores } from './stores'

//kept outside the component: a new object on every render rebuilds every label
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a store or a manager...',
    'ribbon.refresh': 'Reload',
    'gridSorting.sortTextAscending': 'A first',
    'gridSorting.sortTextDescending': 'Z first',
    'grid.noRecordsFound': 'No store matches. Try another name.',
}

const GridExample = () => <LabelsProvider labels={WORDING}>
    <DatasetControl onLoad={loadStores} height='380px'>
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
