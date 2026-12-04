import React from 'react'
import { Stack } from '@fluentui/react'
import { Decimal, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [area, setArea] = React.useState<number | null>(86.5)
    const [rent, setRent] = React.useState<number | null>(24)
    const monthly = (area ?? 0) * (rent ?? 0)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Shop unit 4, Old Town">
            <FormUi.Cell id="area" label="Floor area">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: area, type: 'Decimal', attributes: { Precision: 1 } } }}
                    onNotifyOutputChanged={outputs => setArea(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, suffix: 'm²' })} />
            </FormUi.Cell>
            <FormUi.Cell id="rent" label="Rent">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: rent, type: 'Decimal', attributes: { Precision: 2 } } }}
                    onNotifyOutputChanged={outputs => setRent(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, prefix: 'EUR', suffix: 'per m²' })} />
            </FormUi.Cell>
            <FormUi.Cell id="monthly-rent" label="Monthly rent">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: monthly, type: 'Currency', formatted: context.formatting.formatCurrency(monthly, 2, '€'), attributes: { Precision: 2 } } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
