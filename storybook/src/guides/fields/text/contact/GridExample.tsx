import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [email, setEmail] = React.useState<string | null>('lena.novak@contoso-coffee.com')
    const [phone, setPhone] = React.useState<string | null>('+420 601 234 567')
    const [website, setWebsite] = React.useState<string | null>('https://www.example.com')
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Lena Novák, head buyer">
            <Form.Ui.Cell id="email" label="Email">
                <TextField
                    context={context}
                    parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
                    onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="mobile" label="Mobile">
                <TextField
                    context={context}
                    parameters={{ value: { raw: phone, type: 'SingleLine.Phone' } }}
                    onNotifyOutputChanged={outputs => setPhone(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="website" label="Website">
                <TextField
                    context={context}
                    parameters={{ value: { raw: website, type: 'SingleLine.URL' } }}
                    onNotifyOutputChanged={outputs => setWebsite(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
