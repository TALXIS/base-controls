import React from 'react'
import { Form, Decimal, usePcfContext } from '@talxis/frontend'
import { IInvoice, INVOICES } from './invoices'

const GridExample = () => {
    const context = usePcfContext()
    const [invoices, setInvoices] = React.useState<IInvoice[]>(INVOICES)
    const setAmount = (id: string, amount: number | null) => setInvoices(current => current.map(invoice => invoice.id === id ? { ...invoice, amount } : invoice))
    return <Form.Ui.Section label="Open invoices" cellLabelPosition="Top">
        {invoices.map(invoice => <Form.Ui.Cell key={invoice.id} id={invoice.id} label={`${invoice.customer} (${invoice.currency})`}>
            <Decimal
                context={context}
                parameters={{
                    value: {
                        raw: invoice.amount,
                        type: 'Currency',
                        formatted: typeof invoice.amount === 'number' ? context.formatting.formatCurrency(invoice.amount, invoice.precision, invoice.symbol) : undefined,
                        attributes: { Precision: invoice.precision },
                    },
                }}
                onNotifyOutputChanged={outputs => setAmount(invoice.id, outputs.value ?? null)} />
        </Form.Ui.Cell>)}
    </Form.Ui.Section>
}
