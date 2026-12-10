import React from 'react'
import { Slider, Stack, Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')
    const [width, setWidth] = React.useState(760)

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

    return <Stack tokens={{ childrenGap: 8 }}>
        <Slider label='Width of the page' min={200} max={760} step={10} value={width} onChange={setWidth} valueFormat={value => `${value} px`} showValue styles={{ root: { maxWidth: 420 } }} />
        <Stack styles={{ root: { width, maxWidth: '100%' } }}>
            <Ribbon.Root onLoad={loadCommands} />
        </Stack>
        <Text>Last command: {lastRun}</Text>
    </Stack>
}
