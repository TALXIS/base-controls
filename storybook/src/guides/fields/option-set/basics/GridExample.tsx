import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, OptionSet, TextField, usePcfContext } from '@talxis/base-controls'
import { DELIVERY, SHIPPING_METHODS } from './shipping'

const GridExample = () => {
    const context = usePcfContext()
    const [method, setMethod] = React.useState<number | null>(1)
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Checkout' layout={{ lg: 1 }}>
            <FormUi.Cell label='Shipping'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: method, attributes: { Options: SHIPPING_METHODS } } }}
                    onNotifyOutputChanged={outputs => setMethod(outputs.value ?? null)} />
            </FormUi.Cell>
            <FormUi.Cell label='Delivery' id='delivery'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: method ? DELIVERY[method] : null, type: 'SingleLine.Text' } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
