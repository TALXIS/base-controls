import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 1, 5))
    const [isDispatched, setIsDispatched] = React.useState(true)
    const deliveryContext = { ...context, mode: { ...context.mode, isControlDisabled: isDispatched } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Order 1042" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="created" label="Created on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 0, 12, 14, 5), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="delivery" label="Delivery on">
                <DateTime
                    context={deliveryContext}
                    parameters={{ value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="dispatched" label="Dispatched">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isDispatched, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsDispatched(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
