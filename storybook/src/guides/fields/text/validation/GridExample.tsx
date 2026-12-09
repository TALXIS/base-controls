import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const getEmailError = (email: string | null) => {
    if (!email) {
        return 'Enter an email address.'
    }
    return EMAIL_PATTERN.test(email) ? undefined : 'This is not an email address.'
}

const GridExample = () => {
    const context = usePcfContext()
    const [company, setCompany] = React.useState<string | null>('Contoso Coffee')
    const [email, setEmail] = React.useState<string | null>('invoices@contoso')
    const error = getEmailError(email)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Billing details">
            <Form.Ui.Cell id="company" label="Company">
                <TextField
                    context={context}
                    parameters={{ value: { raw: company, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setCompany(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="email" label="Invoice email">
                <TextField
                    context={context}
                    parameters={{
                        value: { raw: email, type: 'SingleLine.Email', error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
