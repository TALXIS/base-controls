import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'
import { IInvoice, INVOICES } from './invoices'

const GridExample = () => {
    const context = usePcfContext()
    const [invoices, setInvoices] = React.useState<IInvoice[]>(INVOICES)
    const setAmount = (id: string, amount: number | null) => setInvoices(current => current.map(invoice => invoice.id === id ? { ...invoice, amount } : invoice))
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <Form.Ui.Section label="Open invoices" labelWidth={200} layout={{ lg: 1 }}>
            {invoices.map(invoice => <Form.Ui.Cell key={invoice.id} id={invoice.id} label={`${invoice.customer} (${invoice.currency})`}>
                <Decimal
                    context={context}
                    parameters={{
                        value: {
                            raw: invoice.amount,
                            type: 'Currency',
                            formatted: invoice.amount === null ? undefined : context.formatting.formatCurrency(invoice.amount, invoice.precision, invoice.symbol),
                            attributes: { Precision: invoice.precision },
                        },
                    }}
                    onNotifyOutputChanged={outputs => setAmount(invoice.id, typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>)}
        </Form.Ui.Section>
    </Stack>
}
