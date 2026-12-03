import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { STAGES } from './stages'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Stage</Label>
        <OptionSet
            context={readOnlyContext}
            parameters={{
                value: { raw: 3, attributes: { Options: STAGES } },
                EnableOptionSetColors: { raw: true },
            }} />
    </Stack>
}
