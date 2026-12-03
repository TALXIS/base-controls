import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Time logged</Label>
        <Duration context={readOnlyContext} parameters={{ value: { raw: 135 } }} />
    </Stack>
}
