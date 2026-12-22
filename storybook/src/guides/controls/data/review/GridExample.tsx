import React from 'react'
import { Stack } from '@fluentui/react'
import { createEditingModule, DatasetControl, Grid } from '@talxis/frontend'
import { loadPrices } from './prices'
import { ChangeReview } from './ChangeReview'

const gridModules = [createEditingModule()]

const GridExample = () => <DatasetControl.Root onLoad={loadPrices}>
    <DatasetControl.Body>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            <Stack.Item grow={3} styles={{ root: { flexBasis: 460, minWidth: 0 } }}>
                <Grid.ClientSide modules={gridModules} />
            </Stack.Item>
            <Stack.Item grow={2} styles={{ root: { flexBasis: 300, minWidth: 0 } }}>
                <ChangeReview />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
