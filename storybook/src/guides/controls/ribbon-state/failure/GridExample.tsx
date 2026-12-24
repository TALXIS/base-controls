import React from 'react'
import { MessageBar, MessageBarType, Stack, Text } from '@fluentui/react'
import { Card, IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/frontend'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const getMessage = (error: unknown) => error instanceof Error ? error.message : String(error)

//a dialog shows the failures when this slot is left out
const components: IRibbonComponents = {
    executeError: {
        onRender: props => <>
            {props.failures.map((failure, index) => <MessageBar key={index} messageBarType={MessageBarType.error} onDismiss={() => props.onDismiss(failure)}>
                {getMessage(failure.error)}
            </MessageBar>)}
        </>,
    },
}

const GridExample = () => {
    const [payment, setPayment] = React.useState('waiting')
    const [stock, setStock] = React.useState('not reserved')

    const charge = async () => {
        await wait(800)
        throw new Error('The bank declined the card ending 4421.')
    }

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'charge', label: 'Charge the card', icon: { name: 'PaymentCard' }, onExecute: charge },
        { id: 'invoice', label: 'Send an invoice', icon: { name: 'Mail' }, onExecute: () => setPayment('by invoice, within 14 days') },
        { id: 'reserve', label: 'Reserve stock', icon: { name: 'Package' }, onExecute: () => setStock('reserved') },
    ]

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Order SO-1187</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Ribbon.Root onLoad={loadCommands} components={components} />
        <Card.Body>
            <Stack tokens={{ childrenGap: 8 }}>
                <Text>Payment: {payment}</Text>
                <Text>Stock: {stock}</Text>
            </Stack>
        </Card.Body>
    </Card.Root>
}
