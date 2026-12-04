import React from 'react'
import { Label, Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [name, setName] = React.useState<string | null>('Fabrikam Roasters')
    const [tradingName, setTradingName] = React.useState<string | null>(null)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Persona text={name ?? 'New supplier'} secondaryText={tradingName ?? 'Supplier'} size={PersonaSize.size48} />
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Company name</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: name, type: 'SingleLine.Text' } }}
                onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Trading name</Label>
            <TextField
                context={context}
                parameters={{
                    value: { raw: tradingName, type: 'SingleLine.Text' },
                    Placeholder: { raw: 'Such as the name on the shop front' },
                }}
                onNotifyOutputChanged={outputs => setTradingName(outputs.value || null)} />
        </Stack>
    </Stack>
}
