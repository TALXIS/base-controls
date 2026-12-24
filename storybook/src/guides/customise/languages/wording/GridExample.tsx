import React from 'react'
import { createSortingModule, DatasetControl, Grid, LabelsProvider } from '@talxis/frontend'
import { Toggle } from '@fluentui/react'
import { loadProducts } from './products'

//outside the component: a new object draws every label again
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a coffee or a tea...',
    'ribbon.refresh': 'Check the shelf',
    'gridSorting.sortTextAscending': 'A first',
    'gridSorting.sortTextDescending': 'Z first',
    'grid.noRecordsFound': 'Nothing on the shelf by that name.',
}

const DEFAULTS = {}

const GridExample = () => {
    const [isOurs, setIsOurs] = React.useState(true)

    return <>
        <Toggle label='Your wording' inlineLabel checked={isOurs} onChange={(_, checked) => setIsOurs(!!checked)} />
        <LabelsProvider labels={isOurs ? WORDING : DEFAULTS}>
            <DatasetControl.Root key={`${isOurs}`} onLoad={loadProducts} height='365px'>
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
    </>
}
