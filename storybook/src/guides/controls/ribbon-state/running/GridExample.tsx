import React from 'react'
import { ProgressIndicator } from '@fluentui/react'
import { Card, IRibbon, IRibbonCommand, Ribbon } from '@talxis/frontend'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const COMMANDS: IRibbonCommand[] = [
    { id: 'courier', label: 'Book a courier', icon: { name: 'DeliveryTruck' }, onExecute: () => wait(5000) },
    { id: 'labels', label: 'Print labels', icon: { name: 'Print' }, onExecute: () => wait(2000) },
    { id: 'email', label: 'Email the customer', icon: { name: 'Mail' }, onExecute: () => wait(1000) },
]

const GridExample = () => {
    const [running, setRunning] = React.useState<string[]>([])
    const [finished, setFinished] = React.useState<string[]>([])

    const onSetup = (ribbon: IRibbon) => {
        ribbon.events.addEventListener('onBeforeExecute', command => setRunning(labels => [...labels, command.label]))
        ribbon.events.addEventListener('onAfterExecute', command => {
            setRunning(labels => labels.filter(label => label !== command.label))
            setFinished(labels => [...labels.filter(label => label !== command.label), command.label])
        })
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Order SO-1187</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Ribbon.Root onLoad={() => COMMANDS} onSetup={onSetup} />
        <Card.Body>
            <ProgressIndicator
                label={running.length > 0 ? `Working on it: ${running.join(', ')}` : 'Packed and ready to ship'}
                percentComplete={running.length > 0 ? undefined : 0} />
            {finished.map(label => <div key={label}>Done: {label}</div>)}
        </Card.Body>
    </Card.Root>
}
