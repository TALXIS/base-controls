import React from 'react'
import { Form, Decimal, Duration, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [minutes, setMinutes] = React.useState<number | null>(3 * 8 * 60)
    const onChange = (value: unknown) => setMinutes(typeof value === 'number' ? value : null)
    return <Form.Ui.Section label="Effort to paint the shop" cellLabelPosition="Top">
        <Form.Ui.Cell id="working-days" label="A day is 8 hours">
            <Duration
                context={context}
                parameters={{ value: { raw: minutes }, HoursPerDay: { raw: 8 } }}
                onNotifyOutputChanged={outputs => onChange(outputs.value)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="calendar-days" label="A day is 24 hours">
            <Duration
                context={context}
                parameters={{ value: { raw: minutes } }}
                onNotifyOutputChanged={outputs => onChange(outputs.value)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="minutes" label="Minutes you get">
            <Decimal context={readOnlyContext} parameters={{ value: { raw: minutes, type: 'Whole.None' } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
