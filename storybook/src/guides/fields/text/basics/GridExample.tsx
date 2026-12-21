import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [name, setName] = React.useState<string | null>('Fabrikam Roasters')
    const [tradingName, setTradingName] = React.useState<string | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label={name ?? 'New supplier'}>
            <Form.Ui.Cell id="company" label="Company name">
                <TextField
                    context={context}
                    parameters={{ value: { raw: name, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="trading-name" label="Trading name">
                <TextField
                    context={context}
                    parameters={{
                        value: { raw: tradingName, type: 'SingleLine.Text' },
                        Placeholder: { raw: 'Such as the name on the shop front' },
                    }}
                    onNotifyOutputChanged={outputs => setTradingName(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
