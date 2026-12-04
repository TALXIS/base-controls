import React from 'react'
import { ClientSideGrid, createCellSelectionModule, createClipboardModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createRotaProvider } from './rota'

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createRotaProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <ClientSideGrid
            modules={[createEditingModule(), createCellSelectionModule({ handle: { mode: 'fill' } }), createClipboardModule()]}
        />
    </DatasetControl.Body>
</DatasetControl>
