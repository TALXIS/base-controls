import React from 'react'
import dayjs from 'dayjs'
import { ProgressIndicator, Stack, Text } from '@fluentui/react'
import { IRibbon, IRibbonCommand, Ribbon, usePcfContext } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const COMMANDS: IRibbonCommand[] = [
    { id: 'labels', label: 'Print labels', icon: { name: 'Print' }, onExecute: () => wait(1500) },
    { id: 'courier', label: 'Book a courier', icon: { name: 'DeliveryTruck' }, onExecute: () => wait(3000) },
    { id: 'email', label: 'Email the customer', icon: { name: 'Mail' }, onExecute: () => wait(1000) },
]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [running, setRunning] = React.useState<string[]>([])
    const [log, setLog] = React.useState<string[]>([])

    const onSetup = (ribbon: IRibbon) => {
        ribbon.events.addEventListener('onBeforeExecute', command => setRunning(labels => [...labels, command.label]))
        ribbon.events.addEventListener('onAfterExecute', command => {
            setRunning(labels => labels.filter(label => label !== command.label))
            setLog(entries => [`${command.label}: done at ${dayjs().format(formatting.dateFormattingInfo.shortTimePattern)}`, ...entries].slice(0, 3))
        })
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <Ribbon.Root onLoad={() => COMMANDS} onSetup={onSetup} />
        <ProgressIndicator
            label={running.length > 0 ? `Running: ${running.join(', ')}` : 'Order SO-1187 is ready to ship'}
            percentComplete={running.length > 0 ? undefined : 0} />
        {log.map(entry => <Text key={entry} variant='small'>{entry}</Text>)}
    </Stack>
}
