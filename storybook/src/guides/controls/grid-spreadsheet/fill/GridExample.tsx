import React from 'react'
import { ClientSideGrid, createCellSelectionModule, createClipboardModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid
            enableOptionSetColors
            modules={[createEditingModule(), createCellSelectionModule({ handle: { mode: 'fill' } }), createClipboardModule()]}
        />
    </DatasetControl.Body>
</DatasetControl>
