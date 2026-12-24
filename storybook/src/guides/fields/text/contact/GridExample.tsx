import React from 'react'
import { Form, TextField, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const [name, setName] = React.useState<string | null>('Lena Novák')
    const [email, setEmail] = React.useState<string | null>('lena.novak@contoso.example')
    const [phone, setPhone] = React.useState<string | null>('+420 601 234 567')
    const [website, setWebsite] = React.useState<string | null>('https://www.example.com')
    return <Form.Ui.Section label={name ?? 'New contact'} cellLabelPosition='Top'>
        <Form.Ui.Cell id='name' label='Name'>
            <TextField
                context={context}
                parameters={{ value: { raw: name } }}
                onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='email' label='Email'>
            <TextField
                context={context}
                parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
                onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='mobile' label='Mobile'>
            <TextField
                context={context}
                parameters={{ value: { raw: phone, type: 'SingleLine.Phone' } }}
                onNotifyOutputChanged={outputs => setPhone(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='website' label='Website'>
            <TextField
                context={context}
                parameters={{ value: { raw: website, type: 'SingleLine.URL' } }}
                onNotifyOutputChanged={outputs => setWebsite(outputs.value || null)} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
