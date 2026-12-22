import React from 'react'
import { Stack, Toggle } from '@fluentui/react'
import { Card, IRibbonCommand, Ribbon } from '@talxis/frontend'

const GridExample = () => {
    const [isServerUp, setIsServerUp] = React.useState(false)
    const [invoices, setInvoices] = React.useState(3)

    //stands in for asking your server which commands the user may run
    const loadCommands = (): IRibbonCommand[] => {
        if (!isServerUp) {
            throw new Error('The server did not answer.')
        }
        return [{ id: 'new', label: 'New invoice', icon: { name: 'Add' }, onExecute: () => setInvoices(count => count + 1) }]
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='The server answers' inlineLabel checked={isServerUp} onChange={(_, checked) => setIsServerUp(!!checked)} />
        <Card.Root>
            <Card.Header>
                <Card.Header.Start>
                    <Card.Title>Invoices</Card.Title>
                </Card.Header.Start>
            </Card.Header>
            <Ribbon.Root onLoad={loadCommands} />
            <Card.Body>{invoices} invoices today</Card.Body>
        </Card.Root>
    </Stack>
}
