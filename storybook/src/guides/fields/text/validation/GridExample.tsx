import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const getEmailError = (email: string | null) => {
    if (!email) {
        return 'Enter an email address.'
    }
    return EMAIL_PATTERN.test(email) ? undefined : 'This is not an email address.'
}

const GridExample = () => {
    const context = usePcfContext()
    const [email, setEmail] = React.useState<string | null>('orders@contoso')
    const error = getEmailError(email)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Billing email</Label>
        <TextField
            context={context}
            parameters={{
                value: { raw: email, type: 'SingleLine.Email', error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setEmail(outputs.value ?? null)} />
        <Text>{error ? 'Not ready to save' : `Ready to save: ${email}`}</Text>
    </Stack>
}
