import React from 'react'
import { Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'
import { IInvoice, INVOICES } from './invoices'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [invoices, setInvoices] = React.useState<IInvoice[]>(INVOICES)
    const setAmount = (id: string, amount: number | null) => setInvoices(current => current.map(invoice => invoice.id === id ? { ...invoice, amount } : invoice))
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 520 } }}>
        {invoices.map(invoice => <Stack key={invoice.id} horizontal verticalAlign="center" tokens={{ childrenGap: 16 }} styles={{ root: { padding: '10px 16px', borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation4 } }}>
            <Stack.Item grow>
                <Persona text={invoice.customer} secondaryText={`${invoice.id} · ${invoice.currency}`} size={PersonaSize.size40} />
            </Stack.Item>
            <Stack.Item styles={{ root: { width: 170 } }}>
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
            </Stack.Item>
        </Stack>)}
    </Stack>
}
