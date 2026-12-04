import React from 'react'
import { IRibbonCommand, IRibbonComponents, Ribbon, RibbonUiCommandBarComponents } from '@talxis/base-controls'
import { Label, Stack, Text } from '@fluentui/react'

const ICONS_ONLY: IRibbonComponents = {
    commandBar: {
        onRender: props => RibbonUiCommandBarComponents.onRender({ ...props, commands: props.commands.map(command => ({ ...command, iconOnly: true })) }),
    },
}

const createCommands = (onRun: (message: string) => void): IRibbonCommand[] => [
    { id: 'send', label: 'Send invoice', icon: { name: 'Send' }, onExecute: () => onRun('INV-2093 is sent.') },
    { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
        { id: 'pdf', label: 'As PDF', onExecute: () => onRun('INV-2093.pdf is downloading.') },
        { id: 'csv', label: 'As CSV', onExecute: () => onRun('INV-2093.csv is downloading.') },
    ] },
    { id: 'print', label: 'Print', icon: { name: 'Print' }, onExecute: () => onRun('INV-2093 is printing.') },
    { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => onRun('INV-2093 is deleted.') },
]

const GridExample = () => {
    const [message, setMessage] = React.useState('No command run yet.')
    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack>
            <Label>Default</Label>
            <Ribbon onLoad={() => createCommands(setMessage)} />
        </Stack>
        <Stack>
            <Label>Your slot: icons only</Label>
            <Ribbon onLoad={() => createCommands(setMessage)} components={ICONS_ONLY} />
        </Stack>
        <Text>{message}</Text>
    </Stack>
}
