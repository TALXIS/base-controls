import React from 'react'
import { TextField } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createClipboardModule, DatasetControl } from '@talxis/base-controls'
import { createSalesProvider } from './sales'

const PasteBox = () => {
    const [text, setText] = React.useState('')
    return <TextField label='Paste here to see what you copied' multiline rows={3} value={text} onChange={(_, value) => setText(value ?? '')} />
}

const GridExample = () => <>
    <DatasetControl.Root onLoad={async () => ({ provider: createSalesProvider() })}>
        <DatasetControl.Body>
            <Grid.ClientSide modules={[createCellRangeSelectionModule(), createClipboardModule({ copyHeadersToClipboard: true })]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
    <PasteBox />
</>
