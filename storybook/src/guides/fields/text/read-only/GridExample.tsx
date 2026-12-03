import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Account number</Label>
        <TextField
            context={readOnlyContext}
            parameters={{
                value: { raw: 'ACC-20481', type: 'SingleLine.Text' },
                EnableCopyButton: { raw: true },
            }} />
    </Stack>
}
