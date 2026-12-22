import React from 'react'
import { Grid, DatasetControl } from '@talxis/frontend'
import { createReviewsProvider } from './reviews'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createReviewsProvider() })} height='400px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
