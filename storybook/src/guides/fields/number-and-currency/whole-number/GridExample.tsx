import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const TICKET_PRICE = 45

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [tickets, setTickets] = React.useState<number | null>(4)
    const total = (tickets ?? 0) * TICKET_PRICE
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Jazz in the park, Saturday 7 pm">
            <Form.Ui.Cell id="tickets" label="Tickets">
                <Decimal
                    context={context}
                    parameters={{
                        value: { raw: tickets, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setTickets(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="total" label="Total">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: total, type: 'Currency', formatted: context.formatting.formatCurrency(total, 2), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
