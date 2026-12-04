import React from 'react'
import { TextField } from '@fluentui/react'
import { ClientSideGrid, createCellSelectionModule, createClipboardModule, DatasetControl } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const PasteBox = () => {
    const [text, setText] = React.useState('')
    return <TextField label='Paste here to see what you copied' multiline rows={4} value={text} onChange={(_, value) => setText(value ?? '')} />
}

const GridExample = () => <>
    <DatasetControl onLoad={async () => ({ provider: createProductsProvider() })}>
        <DatasetControl.Body>
            <ClientSideGrid
                enableOptionSetColors
                modules={[createCellSelectionModule(), createClipboardModule({ copyHeadersToClipboard: true })]}
            />
        </DatasetControl.Body>
    </DatasetControl>
    <PasteBox />
</>
