import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [area, setArea] = React.useState<number | null>(86.5)
    const [rent, setRent] = React.useState<number | null>(24)
    const monthly = (area ?? 0) * (rent ?? 0)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Shop unit 4, Old Town">
            <Form.Ui.Cell id="area" label="Floor area">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: area, type: 'Decimal', attributes: { Precision: 1 } } }}
                    onNotifyOutputChanged={outputs => setArea(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, suffix: 'm²' })} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="rent" label="Rent">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: rent, type: 'Decimal', attributes: { Precision: 2 } } }}
                    onNotifyOutputChanged={outputs => setRent(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, prefix: 'EUR', suffix: 'per m²' })} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="monthly-rent" label="Monthly rent">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: monthly, type: 'Currency', formatted: context.formatting.formatCurrency(monthly, 2, '€'), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
