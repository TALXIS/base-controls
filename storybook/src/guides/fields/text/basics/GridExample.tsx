import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [name, setName] = React.useState<string | null>('Fabrikam Roasters')
    const [tradingName, setTradingName] = React.useState<string | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label={name ?? 'New supplier'}>
            <FormUi.Cell id="company" label="Company name">
                <TextField
                    context={context}
                    parameters={{ value: { raw: name, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
            </FormUi.Cell>
            <FormUi.Cell id="trading-name" label="Trading name">
                <TextField
                    context={context}
                    parameters={{
                        value: { raw: tradingName, type: 'SingleLine.Text' },
                        Placeholder: { raw: 'Such as the name on the shop front' },
                    }}
                    onNotifyOutputChanged={outputs => setTradingName(outputs.value || null)} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
