import React from 'react'
import { Decimal, Form, MultiSelectOptionSet, usePcfContext } from '@talxis/frontend'
import { DAYS } from './days'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2
const MAX_DAYS = 3
const BOX_PRICE = 18

const getDaysError = (days: number[] | null) => {
    if (!days?.length) {
        return 'Pick at least one delivery day.'
    }
    return days.length > MAX_DAYS ? `We deliver on ${MAX_DAYS} days a week at most.` : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [days, setDays] = React.useState<number[] | null>([1, 2, 3, 5])
    const error = getDaysError(days)
    const price = error ? null : (days?.length ?? 0) * BOX_PRICE
    return <Form.Ui.Section label='Vegetable box' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='days' label='Delivery days' requiredLevel={REQUIRED} colspan={2}>
            <MultiSelectOptionSet
                context={context}
                parameters={{
                    value: { raw: days, attributes: { Options: DAYS }, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='price' label='Price a week'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: price, type: 'Currency', formatted: price === null ? undefined : context.formatting.formatCurrency(price, 2) } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
