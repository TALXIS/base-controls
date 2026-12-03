import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Units in stock</Label>
        <Decimal
            context={readOnlyContext}
            parameters={{
                value: { raw: 1840, type: 'Whole.None' },
                EnableSpinButton: { raw: true },
                EnableCopyButton: { raw: true },
            }} />
    </Stack>
}
