import React from 'react'
import { Decimal, Form, TextField, TwoOptions, usePcfContext } from '@talxis/frontend'

const ORDER = 62
const GIFT_WRAP = 4

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [isGift, setIsGift] = React.useState(false)
    const [message, setMessage] = React.useState<string | null>(null)
    const total = ORDER + (isGift ? GIFT_WRAP : 0)
    return <Form.Ui.Section label='Espresso cups, set of six' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='total' label='To pay'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: total, type: 'Currency', formatted: context.formatting.formatCurrency(total, 2) } }} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='gift' label='Wrap it as a gift'>
            <TwoOptions
                context={context}
                parameters={{ value: { raw: isGift, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes, for $4', Color: '' }] } } }}
                onNotifyOutputChanged={outputs => setIsGift(!!outputs.value)} />
        </Form.Ui.Cell>
        {isGift && <Form.Ui.Cell id='message' label='Message on the card'>
            <TextField
                context={context}
                parameters={{ value: { raw: message }, Placeholder: { raw: 'We write it by hand' } }}
                onNotifyOutputChanged={outputs => setMessage(outputs.value || null)} />
        </Form.Ui.Cell>}
    </Form.Ui.Section>
}
