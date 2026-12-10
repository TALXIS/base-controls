import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [status, setStatus] = React.useState('Waiting for approval')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'approve', label: 'Approve', icon: { name: 'CheckMark' }, onExecute: async () => {
            await wait(800)
            setStatus('Approved')
        } },
        { id: 'pay', label: 'Pay now', icon: { name: 'Money' }, onExecute: async () => {
            await wait(800)
            throw new Error('The bank refused the payment: the account number is missing.')
        } },
    ]

    return <div>
        <Ribbon.Root onLoad={loadCommands} />
        <Text>Invoice INV-2041: {status}</Text>
    </div>
}
