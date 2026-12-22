import React from 'react'
import { Form, Decimal, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [adults, setAdults] = React.useState<number | null>(2)
    const [children, setChildren] = React.useState<number | null>(1)
    const total = (adults ?? 0) * 45 + (children ?? 0) * 20
    return <Form.Ui.Section label="Jazz in the park, Saturday 7 pm" cellLabelPosition="Top">
        <Form.Ui.Cell id="adults" label="Adults, $45 each">
            <Decimal
                context={context}
                parameters={{ value: { raw: adults, type: 'Whole.None' }, EnableSpinButton: { raw: true } }}
                onNotifyOutputChanged={outputs => setAdults(typeof outputs.value === 'number' ? outputs.value : null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="children" label="Children, $20 each">
            <Decimal
                context={context}
                parameters={{ value: { raw: children, type: 'Whole.None' }, EnableSpinButton: { raw: true } }}
                onNotifyOutputChanged={outputs => setChildren(typeof outputs.value === 'number' ? outputs.value : null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="total" label="Total">
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: total, type: 'Currency', formatted: context.formatting.formatCurrency(total, 2), attributes: { Precision: 2 } } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
