import React from 'react'
import { Decimal, Form, MultiSelectOptionSet, usePcfContext } from '@talxis/frontend'
import { LANGUAGES } from './languages'

const BONUS = 40

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [languages, setLanguages] = React.useState<number[] | null>([1, 2])
    const bonus = Math.max((languages?.length ?? 0) - 1, 0) * BONUS
    return <Form.Ui.Section label='Sofia Rossi, support agent' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='languages' label='Languages' colspan={2}>
            <MultiSelectOptionSet
                context={context}
                parameters={{ value: { raw: languages, attributes: { Options: LANGUAGES } } }}
                onNotifyOutputChanged={outputs => setLanguages(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='bonus' label='Language bonus a month'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: bonus, type: 'Currency', formatted: context.formatting.formatCurrency(bonus, 2) } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
