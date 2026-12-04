import React from 'react'
import { Label, Persona, PersonaPresence, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [email, setEmail] = React.useState<string | null>('lena.novak@contoso-coffee.com')
    const [phone, setPhone] = React.useState<string | null>('+420 601 234 567')
    const [website, setWebsite] = React.useState<string | null>('https://www.example.com')
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Persona text="Lena Novák" secondaryText="Head buyer, Contoso Coffee" presence={PersonaPresence.online} size={PersonaSize.size56} />
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Email</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
                onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Mobile</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: phone, type: 'SingleLine.Phone' } }}
                onNotifyOutputChanged={outputs => setPhone(outputs.value || null)} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Website</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: website, type: 'SingleLine.URL' } }}
                onNotifyOutputChanged={outputs => setWebsite(outputs.value || null)} />
        </Stack>
    </Stack>
}
