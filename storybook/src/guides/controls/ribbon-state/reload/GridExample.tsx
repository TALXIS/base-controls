import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbon, IRibbonCommand, Ribbon } from '@talxis/base-controls'

type InvoiceStatus = 'Draft' | 'Sent' | 'Paid'

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [status, setStatus] = React.useState<InvoiceStatus>('Draft')
    const ribbonRef = React.useRef<IRibbon>()

    //the ribbon loads its commands again only when told
    React.useEffect(() => {
        ribbonRef.current?.reload()
    }, [status])

    const loadCommands = (): IRibbonCommand[] => {
        if (status === 'Draft') {
            return [{ id: 'send', label: 'Send', icon: { name: 'Send' }, onExecute: () => setStatus('Sent') }]
        }
        if (status === 'Sent') {
            return [
                { id: 'paid', label: 'Mark as paid', icon: { name: 'Money' }, onExecute: () => setStatus('Paid') },
                { id: 'remind', label: 'Send reminder', icon: { name: 'Mail' }, onExecute: () => wait(1000) },
            ]
        }
        return [{ id: 'reopen', label: 'Start again', icon: { name: 'Undo' }, onExecute: () => setStatus('Draft') }]
    }

    return <div>
        <Ribbon.Root onLoad={loadCommands} onSetup={ribbon => { ribbonRef.current = ribbon }} />
        <Text>Invoice INV-2041 is {status.toLowerCase()}.</Text>
    </div>
}
