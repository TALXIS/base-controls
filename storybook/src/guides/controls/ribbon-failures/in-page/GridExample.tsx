import React from 'react'
import { MessageBar, MessageBarType, Stack, Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const getMessage = (error: unknown) => error instanceof Error ? error.message : String(error)

const components: IRibbonComponents = {
    executeError: {
        onRender: props => <Stack tokens={{ childrenGap: 4 }}>
            {props.failures.map((failure, index) => <MessageBar key={index} messageBarType={MessageBarType.error} onDismiss={() => props.onDismiss(failure)}>
                {getMessage(failure.error)}
            </MessageBar>)}
        </Stack>,
    },
}

const GridExample = () => {
    const [status, setStatus] = React.useState('Waiting for payment')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'reserve', label: 'Reserve stock', icon: { name: 'Package' }, onExecute: async () => {
            await wait(600)
            setStatus('Stock reserved')
        } },
        { id: 'charge', label: 'Charge the card', icon: { name: 'PaymentCard' }, onExecute: async () => {
            await wait(600)
            throw new Error('The card ending 4421 was declined.')
        } },
        { id: 'ship', label: 'Send to the warehouse', icon: { name: 'DeliveryTruck' }, onExecute: async () => {
            await wait(600)
            throw new Error('The warehouse in Brno is offline until 14:00.')
        } },
    ]

    return <div>
        <Ribbon.Root onLoad={loadCommands} components={components} />
        <Text block styles={{ root: { marginTop: 8 } }}>Order SO-1187: {status}</Text>
    </div>
}
