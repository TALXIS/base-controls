import React from 'react'
import { ClientSideGrid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { createLockClosedDealsModule } from './lockClosedDeals'

const WON = 4
const LOST = 5

const GridExample = () => <DatasetControl onLoad={loadDeals} height='460px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createEditingModule(), createLockClosedDealsModule({ closedStages: [WON, LOST], editableColumns: ['stage'] })]} />
    </DatasetControl.Body>
</DatasetControl>
