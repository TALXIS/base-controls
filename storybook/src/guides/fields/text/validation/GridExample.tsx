import React from 'react'
import { Form, TextField, usePcfContext } from '@talxis/frontend'

const getVatNumberError = (vatNumber: string | null) => {
    if (!vatNumber) {
        return 'Enter the VAT number.'
    }
    return /^CZ\d{8,10}$/.test(vatNumber) ? undefined : 'A Czech VAT number is CZ and 8 to 10 digits.'
}

const GridExample = () => {
    const context = usePcfContext()
    const [company, setCompany] = React.useState<string | null>('Contoso Coffee')
    const [vatNumber, setVatNumber] = React.useState<string | null>('CZ270823')
    const [email, setEmail] = React.useState<string | null>('invoices@contoso.example')
    const error = getVatNumberError(vatNumber)
    return <Form.Ui.Section label='Billing details' cellLabelPosition='Top'>
        <Form.Ui.Cell id='company' label='Company'>
            <TextField
                context={context}
                parameters={{ value: { raw: company } }}
                onNotifyOutputChanged={outputs => setCompany(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='vat-number' label='VAT number'>
            <TextField
                context={context}
                parameters={{
                    value: { raw: vatNumber, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setVatNumber(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='email' label='Invoices go to'>
            <TextField
                context={context}
                parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
                onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
