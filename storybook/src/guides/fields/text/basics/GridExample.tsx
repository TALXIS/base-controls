import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [name, setName] = React.useState<string | null>('Contoso Coffee')
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Account name</Label>
        <TextField
            context={context}
            parameters={{
                value: { raw: name, type: 'SingleLine.Text' },
                Placeholder: { raw: 'Enter the account name' },
            }}
            onNotifyOutputChanged={outputs => setName(outputs.value ?? null)} />
        <Text>Reported value: {name === null ? 'empty' : `"${name}"`}</Text>
    </Stack>
}
