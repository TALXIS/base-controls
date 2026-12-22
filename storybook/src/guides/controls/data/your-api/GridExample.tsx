import React from 'react'
import { Stack } from '@fluentui/react'
import { createEditingModule, createSortingModule, DatasetControl, Grid } from '@talxis/frontend'
import { OrdersProvider } from './OrdersProvider'
import { RequestLog } from './RequestLog'

const gridModules = [createSortingModule(), createEditingModule({ enableAutoSave: true })]

const GridExample = () => <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
    <Stack.Item grow={3} styles={{ root: { flexBasis: 480, minWidth: 0 } }}>
        <DatasetControl.Root onLoad={async () => ({ provider: new OrdersProvider() })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={gridModules} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End><DatasetControl.Pagination /></DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Stack.Item>
    <Stack.Item grow={2} styles={{ root: { flexBasis: 320, minWidth: 0 } }}>
        <RequestLog />
    </Stack.Item>
</Stack>
