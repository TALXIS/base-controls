import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => setLastRun('Edit') },
        { id: 'share', label: 'Share', icon: { name: 'Share' }, commands: [
            { id: 'email', label: 'By email', icon: { name: 'Mail' }, onExecute: () => setLastRun('Share by email') },
            { id: 'link', label: 'Copy a link', icon: { name: 'Link' }, onExecute: () => setLastRun('Copy a link') },
        ] },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => setLastRun('Download') },
        { id: 'archive', label: 'Archive', icon: { name: 'Archive' }, disabled: true, tooltip: 'Only a signed contract can be archived', onExecute: () => setLastRun('Archive') },
        { id: 'history', label: 'Version history', icon: { name: 'History' }, onExecute: () => setLastRun('Version history') },
        { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => setLastRun('Delete') },
    ]

    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Ribbon onLoad={loadCommands} />
        <Text>Last command: {lastRun}</Text>
    </Stack>
}
