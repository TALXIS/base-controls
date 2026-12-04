import React from 'react'
import { Label, Stack, useTheme } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const MAX_LENGTH = 160

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [message, setMessage] = React.useState<string | null>('Hi Lena, your order of 12 kg of Ethiopian beans is ready to collect.')
    return <Stack tokens={{ childrenGap: 4 }} styles={{ root: { maxWidth: 420, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Label>Text message to the customer</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: message, type: 'SingleLine.TextArea' } }}
            onNotifyOutputChanged={outputs => setMessage(outputs.value || null)}
            onOverrideComponentProps={props => ({
                ...props,
                rows: 3,
                maxLength: MAX_LENGTH,
                description: `${props.value?.length ?? 0} of ${MAX_LENGTH} characters`,
            })} />
    </Stack>
}
