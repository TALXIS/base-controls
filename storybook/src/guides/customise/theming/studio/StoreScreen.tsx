import React from 'react'
import { Grid, createRowSelectionModule, createSortingModule, DatasetControl, Form, IRibbonCommand } from '@talxis/base-controls'
import { Stack } from '@fluentui/react'
import { krakow, loadStores } from './stores'

const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New store', icon: { name: 'Add' }, onExecute: () => { } },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => { } },
]

const FIELDS = ['manager', 'status', 'openingdate', 'drivethrough']

export const StoreScreen = () => <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
    <Stack.Item styles={{ root: { flex: '2 1 440px', minWidth: 0 } }}>
        <DatasetControl.Root onLoad={loadStores} height='390px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={() => COMMANDS} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors enableZebra modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack.Item>
    <Stack.Item styles={{ root: { flex: '1 1 240px', minWidth: 0 } }}>
        <Form.Root onLoad={async () => ({ record: krakow })}>
            <Form.Ribbon />
            <Form.Section label='Kraków Kazimierz'>
                {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
            </Form.Section>
        </Form.Root>
    </Stack.Item>
</Stack>
