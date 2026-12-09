import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, TextField, usePcfContext } from '@talxis/base-controls'
import { DELIVERY, SHIPPING_METHODS } from './shipping'

const GridExample = () => {
    const context = usePcfContext()
    const [method, setMethod] = React.useState<number | null>(1)
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const delivery = method ? DELIVERY[method] : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Checkout' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Shipping'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: method, attributes: { Options: SHIPPING_METHODS } } }}
                    onNotifyOutputChanged={outputs => setMethod(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Delivery' id='delivery'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: delivery ? `${delivery.arrives}, ${context.formatting.formatCurrency(delivery.price)}` : null, type: 'SingleLine.Text' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
