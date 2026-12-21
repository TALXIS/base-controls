import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [hasConsent, setHasConsent] = React.useState(false)
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Omar Haddad, customer since 2019' layout={{ lg: 1 }}>
            <Form.Ui.Cell id='identity' label='Identity checked'>
                <TwoOptions
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: true, attributes: { Options: [{ Value: 0, Label: 'Not verified', Color: '' }, { Value: 1, Label: 'Verified', Color: '' }] } },
                    }} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id='consent' label='Marketing emails'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: hasConsent, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setHasConsent(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
