import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const run = (name: string) => async () => {
        await wait(1000)
        setLastRun(name)
    }

    const loadCommands = async (): Promise<IRibbonCommand[]> => {
        await wait(800)
        return [
            { id: 'send', label: 'Send quote', icon: { name: 'Send' }, onExecute: run('Send quote') },
            { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
                { id: 'pdf', label: 'As PDF', icon: { name: 'PDF' }, onExecute: run('Download as PDF') },
                { id: 'word', label: 'As Word', icon: { name: 'WordDocument' }, onExecute: run('Download as Word') },
            ] },
            { id: 'print', label: 'Print', icon: { name: 'Print', only: true }, onExecute: run('Print') },
        ]
    }

    return <div>
        <Ribbon onLoad={loadCommands} />
        <Text>Quote Q-1042, last command: {lastRun}</Text>
    </div>
}
