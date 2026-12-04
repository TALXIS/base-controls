import React from 'react'
import { IRibbonCommand, IRibbonComponents, Ribbon, RibbonUiCommandBarComponents } from '@talxis/base-controls'
import { Label, Stack } from '@fluentui/react'

const ICONS_ONLY: IRibbonComponents = {
    commandBar: {
        onRender: props => RibbonUiCommandBarComponents.onRender({ ...props, commands: props.commands.map(command => ({ ...command, iconOnly: true })) }),
    },
}

const loadCommands = (): IRibbonCommand[] => [
    { id: 'send', label: 'Send invoice', icon: { name: 'Send' }, onExecute: () => { } },
    { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
        { id: 'pdf', label: 'As PDF', onExecute: () => { } },
        { id: 'csv', label: 'As CSV', onExecute: () => { } },
    ] },
    { id: 'print', label: 'Print', icon: { name: 'Print' }, onExecute: () => { } },
    { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => { } },
]

const GridExample = () => <Stack tokens={{ childrenGap: 16 }}>
    <Stack>
        <Label>Default</Label>
        <Ribbon onLoad={loadCommands} />
    </Stack>
    <Stack>
        <Label>Your slot: icons only</Label>
        <Ribbon onLoad={loadCommands} components={ICONS_ONLY} />
    </Stack>
</Stack>
