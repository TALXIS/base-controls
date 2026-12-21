import React from 'react'
import { Text, Toggle } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const GridExample = () => {
    const [isLocked, setIsLocked] = React.useState(true)
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'save', label: 'Save', icon: { name: 'Save' }, onExecute: () => setLastRun('Save') },
        { id: 'insert', label: 'Insert', icon: { name: 'Add' }, commands: [
            { id: 'table', label: 'Table', onExecute: () => setLastRun('Insert a table') },
            { id: 'image', label: 'Image', onExecute: () => setLastRun('Insert an image') },
        ] },
        { id: 'publish', label: 'Publish', icon: { name: 'Globe' }, onExecute: () => setLastRun('Publish') },
    ]

    return <div>
        <Toggle label='Someone else is editing this page' inlineLabel checked={isLocked} onChange={(_, checked) => setIsLocked(!!checked)} />
        <Ribbon.Root onLoad={loadCommands} disabled={isLocked} />
        <Text>Last command: {lastRun}</Text>
    </div>
}
