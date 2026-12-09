import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [stock, setStock] = React.useState<number | null>(1840)
    const [isCounting, setIsCounting] = React.useState(false)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: !isCounting } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Paper cups, 250 ml" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="stock" label="Units in stock">
                <Decimal
                    context={lockedContext}
                    parameters={{
                        value: { raw: stock, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStock(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="count" label="Stock count">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isCounting, attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '' }, { Value: 1, Label: 'Open', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsCounting(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
