import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const UNIT_PRICE = 1200
const MAX_DISCOUNT = 50

const getDiscountError = (discount: number | string | null) => {
    if (typeof discount === 'string') {
        return 'Enter a number, such as 12.5.'
    }
    if (discount !== null && (discount < 0 || discount > MAX_DISCOUNT)) {
        return `A discount is between 0 and ${MAX_DISCOUNT} %.`
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [quantity, setQuantity] = React.useState<number | null>(3)
    const [discount, setDiscount] = React.useState<number | string | null>(65)
    const error = getDiscountError(discount)
    const total = typeof discount === 'number' && !error ? (quantity ?? 0) * UNIT_PRICE * (1 - discount / 100) : null
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label={`Espresso machine, ${context.formatting.formatCurrency(UNIT_PRICE, 0)} each`}>
            <Form.Ui.Cell id="quantity" label="Quantity">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: quantity, type: 'Whole.None' } }}
                    onNotifyOutputChanged={outputs => setQuantity(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="discount" label="Discount (%)">
                <Decimal
                    context={context}
                    parameters={{
                        value: { raw: typeof discount === 'number' ? discount : null, type: 'Decimal', attributes: { Precision: 1 }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setDiscount(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="total" label="Line total">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: total, type: 'Currency', formatted: total === null ? undefined : context.formatting.formatCurrency(total, 2), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
