import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Card, IRibbon, IRibbonCommand, Ribbon } from '@talxis/frontend'

type InvoiceStatus = 'Draft' | 'Sent' | 'Paid'

const GridExample = () => {
    const [status, setStatus] = React.useState<InvoiceStatus>('Draft')
    const [reminders, setReminders] = React.useState(0)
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
                { id: 'remind', label: 'Send reminder', icon: { name: 'Mail' }, onExecute: () => setReminders(count => count + 1) },
            ]
        }
        return [{ id: 'reopen', label: 'Back to draft', icon: { name: 'Undo' }, onExecute: () => setStatus('Draft') }]
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Invoice INV-2041 for Fabrikam</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Ribbon.Root onLoad={loadCommands} onSetup={ribbon => { ribbonRef.current = ribbon }} />
        <Card.Body>
            <Stack tokens={{ childrenGap: 8 }}>
                <Text>Status: {status}</Text>
                <Text>Reminders sent: {reminders}</Text>
            </Stack>
        </Card.Body>
    </Card.Root>
}
