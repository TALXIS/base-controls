import React from 'react'
import { Decimal, Form, OptionSet, TextField, usePcfContext } from '@talxis/frontend'
import { DELIVERY, SHIPPING_METHODS } from './shipping'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [method, setMethod] = React.useState<number | null>(1)
    const delivery = method ? DELIVERY[method] : undefined
    return <Form.Ui.Section label='Checkout' cellLabelPosition='Top'>
        <Form.Ui.Cell id='shipping' label='Shipping'>
            <OptionSet
                context={context}
                parameters={{ value: { raw: method, attributes: { Options: SHIPPING_METHODS } } }}
                onNotifyOutputChanged={outputs => setMethod(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='arrives' label='Arrives'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: delivery?.arrives ?? null } }} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='price' label='Price'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: delivery?.price ?? null, type: 'Currency', formatted: delivery && context.formatting.formatCurrency(delivery.price, 2) } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
