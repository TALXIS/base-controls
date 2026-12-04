import React from 'react'
import { Label, Stack, Text, useTheme } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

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
    const theme = useTheme()
    const [quantity, setQuantity] = React.useState<number | null>(3)
    const [discount, setDiscount] = React.useState<number | string | null>(65)
    const error = getDiscountError(discount)
    const total = typeof discount === 'number' && !error ? (quantity ?? 0) * UNIT_PRICE * (1 - discount / 100) : null
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Espresso machine, {context.formatting.formatCurrency(UNIT_PRICE, 0)} each</Text>
        <Stack horizontal tokens={{ childrenGap: 12 }}>
            <Stack tokens={{ childrenGap: 4 }} styles={{ root: { width: 110 } }}>
                <Label>Quantity</Label>
                <Decimal
                    context={context}
                    parameters={{ value: { raw: quantity, type: 'Whole.None' } }}
                    onNotifyOutputChanged={outputs => setQuantity(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Stack>
            <Stack.Item grow>
                <Stack tokens={{ childrenGap: 4 }}>
                    <Label>Discount (%)</Label>
                    <Decimal
                        context={context}
                        parameters={{
                            value: { raw: typeof discount === 'number' ? discount : null, type: 'Decimal', attributes: { Precision: 1 }, error: !!error, errorMessage: error },
                            ShowErrorMessage: { raw: true },
                        }}
                        onNotifyOutputChanged={outputs => setDiscount(outputs.value ?? null)} />
                </Stack>
            </Stack.Item>
        </Stack>
        <Text variant="large">Line total: {total === null ? '—' : context.formatting.formatCurrency(total, 2)}</Text>
    </Stack>
}
