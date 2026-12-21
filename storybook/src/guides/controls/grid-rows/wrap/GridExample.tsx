import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/frontend'
import { createReviewsProvider } from './reviews'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createReviewsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
