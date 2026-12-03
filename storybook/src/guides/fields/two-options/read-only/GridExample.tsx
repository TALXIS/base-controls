import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Identity check</Label>
        <TwoOptions
            context={readOnlyContext}
            parameters={{
                value: {
                    raw: true,
                    attributes: { Options: [{ Value: 0, Label: 'Not verified', Color: '' }, { Value: 1, Label: 'Verified', Color: '' }] },
                },
            }} />
    </Stack>
}
