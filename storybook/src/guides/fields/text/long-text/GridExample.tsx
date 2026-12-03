import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [notes, setNotes] = React.useState<string | null>('Prefers delivery before 9 am.\nCall ahead at the back entrance.')
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 480 } }}>
        <Label>Delivery notes</Label>
        <TextField
            context={context}
            parameters={{ value: { raw: notes, type: 'Multiple' } }}
            onNotifyOutputChanged={outputs => setNotes(outputs.value ?? null)} />
        <Text>Lines: {notes?.split('\n').length ?? 0}</Text>
    </Stack>
}
