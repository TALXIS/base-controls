import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [email, setEmail] = React.useState<string | null>('orders@contoso-coffee.com')
    const [phone, setPhone] = React.useState<string | null>('+44 20 7946 0321')
    const [website, setWebsite] = React.useState<string | null>('https://www.example.com')
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Email</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
            onNotifyOutputChanged={outputs => setEmail(outputs.value ?? null)} />
        <Label>Phone</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: phone, type: 'SingleLine.Phone' } }}
            onNotifyOutputChanged={outputs => setPhone(outputs.value ?? null)} />
        <Label>Website</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: website, type: 'SingleLine.URL' } }}
            onNotifyOutputChanged={outputs => setWebsite(outputs.value ?? null)} />
    </Stack>
}
