import React from 'react'
import { Card, RuntimeHost, RuntimeNotificationBar, usePcfContext, useRerender, useRuntime } from '@talxis/base-controls'
import { PrimaryButton, Stack, Text, useTheme } from '@fluentui/react'
import { InvoiceRuntime } from './InvoiceRuntime'

const Invoice = () => {
    const runtime = useRuntime<InvoiceRuntime>()
    const { formatting } = usePcfContext()
    const theme = useTheme()
    const { rerender } = useRerender()
    const invoice = runtime.getInvoice()
    const total = invoice.lines.reduce((sum, line) => sum + line.amount, 0)

    const approve = async () => {
        await runtime.approve()
        rerender()
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <RuntimeNotificationBar />
        <Text style={{ color: theme.semanticColors.bodySubtext }}>{invoice.supplier}</Text>
        {invoice.lines.map(line => <Stack key={line.text} horizontal horizontalAlign='space-between'>
            <Text>{line.text}</Text>
            <Text>{formatting.formatCurrency(line.amount, 0)}</Text>
        </Stack>)}
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center' style={{ paddingTop: 12, borderTop: `1px solid ${theme.semanticColors.bodyDivider}` }}>
            <Text variant='xLarge' style={{ fontWeight: 600 }}>{formatting.formatCurrency(total, 0)}</Text>
            <PrimaryButton text={runtime.isApproved() ? 'Approved' : 'Approve'} iconProps={{ iconName: runtime.isApproved() ? 'CheckMark' : 'Money' }} disabled={runtime.isApproved()} onClick={approve} />
        </Stack>
    </Stack>
}

//the bar is drawn after setup, so its first message waits for it
const onSetup = (runtime: InvoiceRuntime) => runtime.parts.observe('notifications', notifications => {
    notifications.add({ id: 'due', text: 'Due on Friday: approve it to pay on time.', level: 'WARNING' })
})

const GridExample = () => <Card>
    <Card.Header>
        <Card.Header.Start>
            <Card.Title>Invoice INV-2093</Card.Title>
        </Card.Header.Start>
    </Card.Header>
    <Card.Body>
        <div style={{ minHeight: 220 }}>
            <RuntimeHost createRuntime={() => new InvoiceRuntime()} onSetup={onSetup}>
                <Invoice />
            </RuntimeHost>
        </div>
    </Card.Body>
</Card>
