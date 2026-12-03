import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [allowsEmail, setAllowsEmail] = React.useState(true)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Marketing emails</Label>
        <TwoOptions
            context={context}
            parameters={{
                value: {
                    raw: allowsEmail,
                    attributes: { Options: [{ Value: 0, Label: 'Do not allow', Color: '' }, { Value: 1, Label: 'Allow', Color: '' }] },
                },
            }}
            onNotifyOutputChanged={outputs => setAllowsEmail(outputs.value ?? false)} />
        <Text>Reported value: {String(allowsEmail)}</Text>
    </Stack>
}
