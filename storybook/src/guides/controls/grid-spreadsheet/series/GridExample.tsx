import React from 'react'
import { Grid, createCellRangeSelectionModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createDeliveriesProvider } from './deliveries'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDeliveriesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            //the fill handle shows only in a grid that can be edited
            modules={[createEditingModule(), createCellRangeSelectionModule({ handle: { mode: 'fill' } })]}
        />
    </DatasetControl.Body>
</DatasetControl.Root>
