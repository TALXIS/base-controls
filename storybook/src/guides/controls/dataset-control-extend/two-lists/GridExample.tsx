import React from 'react'
import { Stack } from '@fluentui/react'
import { createRowSelectionModule, DatasetControl, Grid } from '@talxis/frontend'
import { loadCustomers } from './data'
import { Orders } from './Orders'

const gridModules = [createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <DatasetControl.Root onLoad={loadCustomers}>
    <DatasetControl.Body>
        <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
            <Stack.Item grow={2} styles={{ root: { flexBasis: 300, minWidth: 0 } }}>
                <Grid.ClientSide modules={gridModules} />
            </Stack.Item>
            <Stack.Item grow={4} styles={{ root: { flexBasis: 480, minWidth: 0 } }}>
                <Orders />
            </Stack.Item>
        </Stack>
    </DatasetControl.Body>
</DatasetControl.Root>
