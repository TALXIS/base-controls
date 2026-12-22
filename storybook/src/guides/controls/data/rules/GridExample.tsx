import React from 'react'
import { Stack } from '@fluentui/react'
import { createEditingModule, createRowSelectionModule, DatasetControl, Grid } from '@talxis/frontend'
import { loadQuotes } from './quotes'
import { QuoteCard } from './QuoteCard'

const gridModules = [createEditingModule(), createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <DatasetControl.Root onLoad={loadQuotes}>
    <DatasetControl.Body>
        <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
            <Stack.Item grow={4} styles={{ root: { flexBasis: 520, minWidth: 0 } }}>
                <Grid.ClientSide modules={gridModules} />
            </Stack.Item>
            <Stack.Item grow={1} styles={{ root: { flexBasis: 240, minWidth: 0 } }}>
                <QuoteCard />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
