import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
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
    const theme = useTheme()
    const [company, setCompany] = React.useState<string | null>('Contoso Coffee')
    const [email, setEmail] = React.useState<string | null>('invoices@contoso')
    const error = getEmailError(email)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Billing details</Text>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Company</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: company, type: 'SingleLine.Text' } }}
                onNotifyOutputChanged={outputs => setCompany(outputs.value || null)} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label required>Invoice email</Label>
            <TextField
                context={context}
                parameters={{
                    value: { raw: email, type: 'SingleLine.Email', error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
        </Stack>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <Icon iconName={error ? 'StatusErrorFull' : 'CompletedSolid'} styles={{ root: { color: error ? theme.semanticColors.errorIcon : theme.semanticColors.successIcon } }} />
            <Text>{error ? 'Fix the email before saving' : 'Ready to save'}</Text>
        </Stack>
    </Stack>
}
