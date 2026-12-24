import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Card, IRibbonCommand, Ribbon } from '@talxis/frontend'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [status, setStatus] = React.useState('Draft')
    const [files, setFiles] = React.useState('None yet')

    const send = async () => {
        await wait(1500)
        setStatus('Sent to Northwind')
    }

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'send', label: 'Send quote', icon: { name: 'Send' }, onExecute: send },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
            { id: 'pdf', label: 'As PDF', icon: { name: 'PDF' }, onExecute: () => setFiles('Q-1042.pdf') },
            { id: 'word', label: 'As Word', icon: { name: 'WordDocument' }, onExecute: () => setFiles('Q-1042.docx') },
        ] },
        { id: 'print', label: 'Print', icon: { name: 'Print', only: true }, tooltip: 'Print', onExecute: () => setFiles('Q-1042, on paper') },
    ]

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Quote Q-1042</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Ribbon.Root onLoad={loadCommands} />
        <Card.Body>
            <Stack tokens={{ childrenGap: 8 }}>
                <Text>42 folding chairs for Northwind</Text>
                <Text>Status: {status}</Text>
                <Text>Copies: {files}</Text>
            </Stack>
        </Card.Body>
    </Card.Root>
}
