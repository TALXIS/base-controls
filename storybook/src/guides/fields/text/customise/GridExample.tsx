import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const MAX_LENGTH = 160

const GridExample = () => {
    const context = usePcfContext()
    const [message, setMessage] = React.useState<string | null>('Your order is ready to collect.')
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 480 } }}>
        <Label>Text message</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: message, type: 'SingleLine.TextArea' } }}
            onNotifyOutputChanged={outputs => setMessage(outputs.value ?? null)}
            onOverrideComponentProps={props => ({
                ...props,
                maxLength: MAX_LENGTH,
                description: `${props.value?.length ?? 0} of ${MAX_LENGTH} characters`,
            })} />
    </Stack>
}
